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
console.log("Analytics source contract: 6 assertions passed");
