import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const component = readFileSync(new URL("../src/components/GoogleAnalytics.tsx", import.meta.url), "utf8");
const helpers = readFileSync(new URL("../src/lib/gtag.ts", import.meta.url), "utf8");

// These source-contract checks catch redundant manual tracking being reintroduced.
// They cannot establish the actual GA4 event count; verify that in DebugView.
assert.equal((component.match(/gtag\(['"]config['"]/g) ?? []).length, 1);
assert.doesNotMatch(component, /usePathname|useSearchParams|useEffect|page_path|page_location/);
assert.doesNotMatch(helpers, /['"]config['"]|pageview\(/);
assert.doesNotMatch(helpers, /label:\s*(query|topic)\b/);
assert.match(helpers, /action:\s*"search"/);
assert.match(helpers, /action:\s*"topic_opened"/);
assert.match(component, /useSyncExternalStore\(subscribe, getSnapshot, getServerSnapshot\)/);
assert.match(component, /!GA_MEASUREMENT_ID \|\| !onPublicSite/);
assert.match(helpers, /!isAnalyticsHost\(window\.location\.hostname\)/);

process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = "G-TESTONLY";
const { isAnalyticsHost, trackEvent } = await import("../src/lib/gtag.ts");
for (const host of ["www.visualizer.wiki", "visualizer.wiki"]) {
  assert.equal(isAnalyticsHost(host), true);
}
for (const host of ["localhost", "127.0.0.1", "wikipedia-visualizer-preview.vercel.app", "visualizer.wiki.example.com", ""]) {
  assert.equal(isAnalyticsHost(host), false);
}
let eventCount = 0;
try {
  for (const host of ["localhost", "wikipedia-visualizer-preview.vercel.app", "www.visualizer.wiki"]) {
    globalThis.window = { location: { hostname: host }, gtag: () => { eventCount++; } };
    trackEvent({ action: "test" });
    assert.equal(eventCount, host === "www.visualizer.wiki" ? 1 : 0);
  }
} finally {
  delete globalThis.window;
}
console.log("Analytics source and hostname contracts: 19 assertions passed");
