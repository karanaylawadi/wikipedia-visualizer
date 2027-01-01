import assert from "node:assert/strict";
import test from "node:test";

process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = "G-TESTONLY";
process.env.NEXT_PUBLIC_GA4_ENABLED = "true";

const analytics = await import("../src/lib/gtag.ts");
const sensitiveText = "PRIVATE-MARIE-CURIE-QUERY-9f4c";

function installWindow(hostname = "www.visualizer.wiki") {
  const values = new Map();
  const calls = [];
  globalThis.window = {
    location: {
      hostname,
      origin: "https://www.visualizer.wiki",
      pathname: "/results",
    },
    localStorage: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
      removeItem: (key) => values.delete(key),
    },
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => true,
    gtag: (...args) => calls.push(args),
  };
  return { calls, values };
}

test("no analytics calls are made until explicit consent is saved", () => {
  const { calls } = installWindow();
  try {
    assert.equal(analytics.getAnalyticsConsent(), null);
    analytics.trackSearch(sensitiveText);
    analytics.trackPageView(`/results?topic=${encodeURIComponent(sensitiveText)}`);
    assert.deepEqual(calls, []);
  } finally {
    delete globalThis.window;
  }
});

test("granted consent sends only sanitized page and interaction data", () => {
  const { calls } = installWindow();
  try {
    assert.equal(analytics.saveAnalyticsConsent("granted"), true);
    analytics.trackSearch(sensitiveText);
    analytics.trackTopicOpened(sensitiveText);
    analytics.trackPageView(`/results?topic=${encodeURIComponent(sensitiveText)}`);
    analytics.trackPageView(`/guide/${encodeURIComponent(sensitiveText)}?q=${encodeURIComponent(sensitiveText)}`);

    const events = calls.filter(([command]) => command === "event");
    const safeContext = {
      page_location: "https://www.visualizer.wiki/results",
      page_referrer: "https://www.visualizer.wiki",
      page_title: "/results",
    };
    assert.deepEqual(events[0], [
      "event",
      "search",
      { event_category: "engagement", ...safeContext },
    ]);
    assert.deepEqual(events[1], [
      "event",
      "topic_opened",
      { event_category: "engagement", ...safeContext },
    ]);
    assert.deepEqual(events[2], [
      "event",
      "page_view",
      safeContext,
    ]);
    assert.deepEqual(events[3], [
      "event",
      "page_view",
      {
        page_location: "https://www.visualizer.wiki/guide",
        page_referrer: "https://www.visualizer.wiki",
        page_title: "/guide",
      },
    ]);
    assert.equal(JSON.stringify(calls).includes(sensitiveText), false);
  } finally {
    delete globalThis.window;
  }
});

test("rejecting consent immediately blocks event payloads", () => {
  const { calls } = installWindow();
  try {
    analytics.saveAnalyticsConsent("granted");
    analytics.trackSearch("safe before revoke");
    assert.equal(analytics.saveAnalyticsConsent("denied"), true);
    analytics.trackSearch(sensitiveText);
    analytics.trackPageView(`/results?topic=${encodeURIComponent(sensitiveText)}`);
    assert.equal(calls.filter(([command]) => command === "event").length, 1);
  } finally {
    delete globalThis.window;
  }
});

test("staging host remains blocked even when a consent choice is granted", () => {
  const { calls } = installWindow("visualizer-v27-staging.karan-aylawadi.workers.dev");
  try {
    analytics.saveAnalyticsConsent("granted");
    analytics.trackSearch(sensitiveText);
    analytics.trackPageView(`/results?topic=${encodeURIComponent(sensitiveText)}`);
    assert.deepEqual(calls, []);
  } finally {
    delete globalThis.window;
  }
});

test("GA4 config disables implicit page views and referrer-derived signals", () => {
  const calls = [];
  analytics.configureAnalyticsTag(
    (...args) => calls.push(args),
    "G-TESTONLY",
    analytics.buildPageViewParams("/results?private=query", "https://www.visualizer.wiki"),
  );
  assert.equal(calls[0][0], "js");
  assert.equal(calls[1][0], "config");
  assert.equal(calls[1][1], "G-TESTONLY");
  assert.deepEqual(calls[1][2], {
    send_page_view: false,
    ignore_referrer: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: "https://www.visualizer.wiki/results",
    page_referrer: "https://www.visualizer.wiki",
    page_title: "/results",
  });
  assert.equal(calls.some((call) => call[1] === "page_view"), false);
});

test("mocked tag loading waits for consent and only queues sanitized page views", () => {
  installWindow();
  const originalDocument = globalThis.document;
  const scripts = [];
  globalThis.document = {
    createElement: () => ({
      id: "",
      async: false,
      src: "",
      onload: null,
      onerror: null,
      remove() {
        const index = scripts.indexOf(this);
        if (index >= 0) scripts.splice(index, 1);
      },
    }),
    head: {
      appendChild: (script) => scripts.push(script),
    },
  };

  try {
    analytics.loadAnalyticsTag(() => {});
    assert.equal(scripts.length, 0);

    analytics.saveAnalyticsConsent("granted");
    let loaded = false;
    const stop = analytics.loadAnalyticsTag(() => {
      loaded = true;
    });
    assert.equal(scripts.length, 1);
    assert.equal(
      scripts[0].src,
      "https://www.googletagmanager.com/gtag/js?id=G-TESTONLY",
    );
    assert.equal(
      Object.prototype.toString.call(globalThis.window.dataLayer[1]),
      "[object Arguments]",
    );
    assert.deepEqual(Array.from(globalThis.window.dataLayer[1]), [
      "config",
      "G-TESTONLY",
      {
        send_page_view: false,
        ignore_referrer: true,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: "https://www.visualizer.wiki/results",
        page_referrer: "https://www.visualizer.wiki",
        page_title: "/results",
      },
    ]);

    scripts[0].onload();
    assert.equal(loaded, true);
    analytics.trackPageView(`/results?topic=${encodeURIComponent(sensitiveText)}`);
    const payloads = globalThis.window.dataLayer;
    assert.equal(
      Object.prototype.toString.call(payloads[3]),
      "[object Arguments]",
    );
    assert.deepEqual(Array.from(payloads[3]), [
      "event",
      "page_view",
      {
        page_location: "https://www.visualizer.wiki/results",
        page_referrer: "https://www.visualizer.wiki",
        page_title: "/results",
      },
    ]);
    assert.equal(JSON.stringify(payloads.map((entry) => Array.from(entry))).includes(sensitiveText), false);

    analytics.saveAnalyticsConsent("denied");
    stop();
    assert.equal(scripts.length, 0);
    const revokeCommands = payloads
      .map((entry) => Array.from(entry))
      .filter(([command, action]) => command === "consent" && action === "update");
    assert.deepEqual(revokeCommands.at(-1), [
      "consent",
      "update",
      {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      },
    ]);
    assert.equal(globalThis.window.gtag, undefined);
  } finally {
    delete globalThis.window;
    if (originalDocument === undefined) delete globalThis.document;
    else globalThis.document = originalDocument;
  }
});

test("storage failures fail closed", () => {
  const { calls } = installWindow();
  Object.defineProperty(globalThis.window, "localStorage", {
    get() {
      throw new DOMException("blocked", "SecurityError");
    },
  });
  try {
    assert.equal(analytics.getAnalyticsConsent(), null);
    assert.equal(analytics.saveAnalyticsConsent("granted"), false);
    analytics.trackSearch(sensitiveText);
    assert.deepEqual(calls, []);
  } finally {
    delete globalThis.window;
  }
});

test("failed consent revocation removes a saved grant when possible and blocks this session", () => {
  const { calls, values } = installWindow();
  try {
    analytics.saveAnalyticsConsent("granted");
    analytics.trackSearch("before revoke");
    globalThis.window.localStorage.setItem = () => {
      throw new DOMException("full", "QuotaExceededError");
    };

    assert.equal(analytics.saveAnalyticsConsent("denied"), false);
    assert.equal(values.has("visualizer-analytics-consent-v1"), false);
    assert.equal(analytics.getAnalyticsConsent(), "denied");
    analytics.trackSearch(sensitiveText);
    assert.equal(calls.filter(([command]) => command === "event").length, 1);
  } finally {
    delete globalThis.window;
  }
});
