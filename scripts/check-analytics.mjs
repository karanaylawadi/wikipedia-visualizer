import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const component = readFileSync(new URL("../src/components/GoogleAnalytics.tsx", import.meta.url), "utf8");
const consent = readFileSync(new URL("../src/components/AnalyticsConsent.tsx", import.meta.url), "utf8");
const helpers = readFileSync(new URL("../src/lib/gtag.ts", import.meta.url), "utf8");
const packageJson = readFileSync(new URL("../package.json", import.meta.url), "utf8");

assert.match(packageJson, /NEXT_PUBLIC_GA4_ENABLED=.*false/);
assert.match(component, /usePathname/);
assert.match(component, /useSearchParams/);
assert.match(component, /consent === "granted"/);
assert.match(component, /loadAnalyticsTag/);
assert.doesNotMatch(component, /location\.href|document\.referrer/);
assert.match(helpers, /!isAnalyticsPermitted\(\)/);
assert.match(helpers, /document\.head\.appendChild\(script\)/);
assert.match(helpers, /send_page_view:\s*false/);
assert.match(helpers, /ignore_referrer:\s*true/);
assert.match(helpers, /allow_google_signals:\s*false/);
assert.match(helpers, /page_location:\s*origin \+ path/);
assert.doesNotMatch(helpers, /event_label|page_path/);
assert.match(consent, /Allow optional analytics/);
assert.match(consent, /Reject analytics/);
assert.match(consent, /Privacy choices/);

process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = "G-TESTONLY";
process.env.NEXT_PUBLIC_GA4_ENABLED = "true";
const {
  isAnalyticsHost,
  saveAnalyticsConsent,
  trackEvent,
} = await import("../src/lib/gtag.ts");

for (const host of ["www.visualizer.wiki", "visualizer.wiki"]) {
  assert.equal(isAnalyticsHost(host), true);
}
for (const host of ["localhost", "127.0.0.1", "visualizer-v27-staging.karan-aylawadi.workers.dev", "visualizer.wiki.example.com", ""]) {
  assert.equal(isAnalyticsHost(host), false);
}

let eventCount = 0;
try {
  for (const host of ["localhost", "visualizer-v27-staging.karan-aylawadi.workers.dev", "www.visualizer.wiki"]) {
    const stored = host === "www.visualizer.wiki" ? "granted" : null;
    globalThis.window = {
      location: {
        hostname: host,
        origin: "https://www.visualizer.wiki",
        pathname: "/results",
      },
      localStorage: {
        getItem: () => stored,
        setItem: () => {},
      },
      dispatchEvent: () => true,
      gtag: (...args) => {
        if (args[0] === "event") eventCount++;
      },
    };
    if (host === "www.visualizer.wiki") assert.equal(saveAnalyticsConsent("granted"), true);
    trackEvent({ action: "search", category: "engagement" });
    assert.equal(eventCount, host === "www.visualizer.wiki" ? 1 : 0);
  }
} finally {
  delete globalThis.window;
}

console.log("Analytics host, consent, and privacy source contracts passed.");
