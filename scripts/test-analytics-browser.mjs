import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { createServer } from "node:net";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright";

const root = new URL("..", import.meta.url);
const publicOrigin = "http://www.visualizer.wiki";
const stagingOrigin = "http://visualizer-v27-staging.karan-aylawadi.workers.dev";
const measurementId = "G-TESTONLY";
const privateQuery = "PRIVATE-MARIE-CURIE-QUERY-9f4c";
const collectorPrefix = "https://www.google-analytics.com/g/collect";

async function findPort() {
  const server = createServer();
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Could not allocate a local test port.");
  }
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
  return address.port;
}

async function waitForServer(url, server, output) {
  const deadline = Date.now() + 120_000;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`Local app exited before becoming ready:\n${output()}`);
    }
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
    }
    await delay(500);
  }
  throw new Error(`Local app did not become ready:\n${output()}`);
}

const mockGoogleTag = String.raw`(() => {
  let consent = "granted";
  let pageContext = {
    page_location: window.location.href,
    page_referrer: document.referrer,
    page_title: document.title
  };
  const originalGtag = window.gtag;
  const queuedCommands = window.dataLayer.slice();

  function collect(name, params = {}) {
    if (consent !== "granted") return;
    const payload = new URLSearchParams();
    for (const [key, value] of Object.entries({ ...pageContext, ...params, en: name })) {
      payload.set(key, String(value));
    }
    fetch("https://www.google-analytics.com/g/collect?" + payload.toString(), {
      method: "GET",
      mode: "no-cors"
    }).catch(() => {});
  }

  function execute(args) {
    if (args[0] === "consent" && args[1] === "update") {
      consent = args[2].analytics_storage;
      return;
    }
    if (args[0] === "config") {
      pageContext = { ...pageContext, ...args[2] };
      if (args[2].send_page_view !== false) collect("page_view", pageContext);
      return;
    }
    if (args[0] === "event") collect(args[1], args[2] || {});
  }

  window.gtag = function (...args) {
    originalGtag.apply(window, args);
    execute(args);
  };
  queuedCommands.forEach(execute);

  const pushState = history.pushState;
  history.pushState = function (...args) {
    pushState.apply(this, args);
    collect("page_view", { page_location: window.location.href });
  };
})();`;

async function waitForCollectorCount(requests, expected) {
  const deadline = Date.now() + 5_000;
  while (requests.length < expected && Date.now() < deadline) {
    await delay(25);
  }
  assert.equal(requests.length, expected);
}

const port = await findPort();
const localOrigin = `http://127.0.0.1:${port}`;
const testEnvironment = {
  ...process.env,
  NEXT_PUBLIC_GA4_ENABLED: "true",
  NEXT_PUBLIC_GA_MEASUREMENT_ID: measurementId,
  NEXT_TELEMETRY_DISABLED: "1",
};
const build = spawnSync(
  process.execPath,
  ["node_modules/next/dist/bin/next", "build"],
  { cwd: root, env: testEnvironment, stdio: "inherit" },
);
if (build.error) throw build.error;
if (build.status !== 0) {
  throw new Error(`Test build failed with exit status ${build.status}.`);
}

const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)],
  { cwd: root, env: testEnvironment, stdio: ["ignore", "pipe", "pipe"] },
);
let serverOutput = "";
server.stdout.setEncoding("utf8").on("data", (chunk) => (serverOutput += chunk));
server.stderr.setEncoding("utf8").on("data", (chunk) => (serverOutput += chunk));

let browser;
try {
  await waitForServer(localOrigin, server, () => serverOutput);
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  const collectorRequests = [];
  let tagRequests = 0;

  const mockNetwork = async (route) => {
    const url = route.request().url();
    const simulatedOrigin = [publicOrigin, stagingOrigin].find((origin) =>
      url.startsWith(origin),
    );
    if (simulatedOrigin) {
      await route.continue({ url: url.replace(simulatedOrigin, localOrigin) });
      return;
    }
    if (url.startsWith("https://www.googletagmanager.com/gtag/js")) {
      tagRequests++;
      await route.fulfill({
        status: 200,
        contentType: "application/javascript",
        body: mockGoogleTag,
      });
      return;
    }
    if (url.startsWith(collectorPrefix)) {
      collectorRequests.push(url);
      await route.abort();
      return;
    }
    if (url.startsWith(localOrigin)) {
      await route.continue();
      return;
    }
    await route.abort();
  };
  await context.route("**/*", mockNetwork);

  await page.goto(
    `${publicOrigin}/guide/clouds-white?probe=${encodeURIComponent(privateQuery)}`,
    { waitUntil: "domcontentloaded" },
  );
  await page.getByRole("heading", { level: 1 }).waitFor();
  assert.equal(tagRequests, 0, "the GA tag must not load before consent");
  assert.equal(collectorRequests.length, 0, "no collector request before consent");

  const pageViewRequest = page.waitForRequest(
    (request) => request.url().startsWith(collectorPrefix),
  );
  await page.getByRole("button", { name: "Allow optional analytics" }).click();
  try {
    await page.waitForFunction(
      () => document.querySelector("#ga4-consent-script") !== null,
      { timeout: 5_000 },
    );
  } catch (error) {
    const state = await page.evaluate(() => ({
      url: location.href,
      hostname: location.hostname,
      consent: localStorage.getItem("visualizer-analytics-consent-v1"),
      tagScript: Boolean(document.querySelector("#ga4-consent-script")),
    }));
    throw new Error(`Analytics tag did not load: ${JSON.stringify(state)}`, {
      cause: error,
    });
  }
  const pageView = await pageViewRequest;
  const pageViewParams = new URL(pageView.url()).searchParams;
  assert.equal(pageViewParams.get("en"), "page_view");
  assert.equal(pageViewParams.get("page_location"), `${publicOrigin}/guide`);
  assert.equal(pageViewParams.get("page_referrer"), publicOrigin);
  assert.equal(pageViewParams.get("page_title"), "/guide");
  assert.equal(pageView.url().includes(privateQuery), false);

  await waitForCollectorCount(collectorRequests, 2);
  assert.equal(
    collectorRequests.some((url) => {
      const params = new URL(url).searchParams;
      return params.get("en") === "guide_view";
    }),
    true,
    "a consented guide view must emit the guide_view event",
  );

  const interactionRequest = page.waitForRequest((request) => {
    const url = request.url();
    return (
      url.startsWith(collectorPrefix) &&
      new URL(url).searchParams.get("en") === "search"
    );
  });
  await page.evaluate((origin) => {
    window.gtag?.("event", "search", {
      event_category: "engagement",
      page_location: `${origin}/guide`,
      page_referrer: origin,
      page_title: "/guide",
    });
  }, publicOrigin);
  const interaction = await interactionRequest;
  const interactionParams = new URL(interaction.url()).searchParams;
  assert.equal(interactionParams.get("page_location"), `${publicOrigin}/guide`);
  assert.equal(interactionParams.get("page_referrer"), publicOrigin);
  assert.equal(interactionParams.get("page_title"), "/guide");
  assert.equal(interaction.url().includes(privateQuery), false);
  await waitForCollectorCount(collectorRequests, 2);
  await waitForCollectorCount(collectorRequests, 3);
  assert.equal(
    collectorRequests.length,
    3,
    "only one page view, one guide view and one test event",
  );

  await page.getByRole("button", { name: "Privacy choices" }).click();
  await page.getByRole("button", { name: "Reject analytics" }).click();
  await page.waitForFunction(() => window.gtag === undefined);
  const requestsAtRevocation = collectorRequests.length;
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Visual Guides", exact: true })
    .click();
  await page.waitForURL(/\/featured$/);
  await delay(250);
  assert.equal(
    collectorRequests.length,
    requestsAtRevocation,
    "revoked consent must silence SDK history listeners and app navigation",
  );
  assert.equal(tagRequests, 1, "navigation after revoke must not reload the tag");
  const stagingContext = await browser.newContext();
  await stagingContext.addInitScript(
    (key) => localStorage.setItem(key, "granted"),
    "visualizer-analytics-consent-v1",
  );
  await stagingContext.route("**/*", mockNetwork);
  const stagingPage = await stagingContext.newPage();
  await stagingPage.goto(`${stagingOrigin}/guide/clouds-white`, {
    waitUntil: "domcontentloaded",
  });
  await stagingPage.getByRole("heading", { level: 1 }).waitFor();
  await delay(250);
  assert.equal(tagRequests, 1, "staging must not load GA even with saved consent");
  assert.equal(
    collectorRequests.length,
    requestsAtRevocation,
    "staging must not send GA requests",
  );
  await stagingContext.close();
  console.log(
    "Browser analytics test passed: 0 pre-consent requests, 3 sanitized requests after grant, 0 after revoke/navigation, and no staging requests with saved consent.",
  );
} finally {
  if (browser) await browser.close();
  if (server.exitCode === null) {
    const exited = new Promise((resolve) => server.once("exit", resolve));
    server.kill("SIGTERM");
    await Promise.race([
      exited,
      delay(10_000),
    ]);
    if (server.exitCode === null) {
      server.kill("SIGKILL");
      await exited;
    }
  }
}
