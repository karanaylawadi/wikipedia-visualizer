import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  buildAllowedUrls,
  buildIndexNowPayload,
  mapChangedFilesToUrls,
  submitIndexNow,
} from "../src/lib/indexnow.ts";

const testCatalog = {
  guideSlugs: new Set(["how-does-mri-work", "why-is-the-sky-blue"]),
  approvedExplainerSlugs: new Set(["how-does-the-space-station-stay-cool"]),
  hubPaths: ["/topics/sun-light-and-colour"],
  pilotImageSlugs: new Set(["why-is-the-sky-blue"]),
};
const allowedUrls = buildAllowedUrls(testCatalog);

test("IndexNow public key file exists in public/ and matches INDEXNOW_KEY", () => {
  const keyFile = path.join(process.cwd(), "public", `${INDEXNOW_KEY}.txt`);
  assert.ok(fs.existsSync(keyFile), `Missing ${keyFile}`);
  assert.equal(fs.readFileSync(keyFile, "utf8").trim(), INDEXNOW_KEY);
});

test("mapChangedFilesToUrls emits changed published pages, templates, and link diffs while skipping held drafts/docs", () => {
  const direct = mapChangedFilesToUrls(
    [
      "content/guides/batch-16/02-how-does-mri-work.json",
      "content/explained/2026-12/02-how-does-the-space-station-stay-cool.json",
      "content/explained/2026-12/99-held-draft.json",
      "docs/seo/topic-hubs-and-internal-links.md",
      "tests/visuals.test.mjs",
      "src/app/featured/page.tsx",
    ],
    testCatalog,
  );
  assert.deepEqual(direct, [
    "https://www.visualizer.wiki/guide/how-does-mri-work",
    "https://www.visualizer.wiki/explained/how-does-the-space-station-stay-cool",
    "https://www.visualizer.wiki/featured",
  ]);

  const templateAndLinkDiff = mapChangedFilesToUrls(
    [
      "content/hubs/topic-hubs.json",
      "content/hubs/related-links.json",
      "public/images/guides/why-is-the-sky-blue-diagram.svg",
    ],
    testCatalog,
    { changedLinkSlugs: new Set(["how-does-mri-work"]) },
  );
  assert.deepEqual(templateAndLinkDiff, [
    "https://www.visualizer.wiki/topics/sun-light-and-colour",
    "https://www.visualizer.wiki/featured",
    "https://www.visualizer.wiki/",
    "https://www.visualizer.wiki/guide/how-does-mri-work",
    "https://www.visualizer.wiki/guide/why-is-the-sky-blue",
  ]);
});

test("buildIndexNowPayload enforces canonical allowlist and rejects unsafe URLs", () => {
  const payload = buildIndexNowPayload(
    [
      "https://www.visualizer.wiki/guide/why-is-the-sky-blue",
      "https://www.visualizer.wiki/guide/why-is-the-sky-blue",
    ],
    allowedUrls,
  );
  assert.equal(payload.keyLocation, INDEXNOW_KEY_LOCATION);
  assert.deepEqual(payload.urlList, [
    "https://www.visualizer.wiki/guide/why-is-the-sky-blue",
  ]);

  for (const bad of [
    "https://evil.example/phish",
    "https://www.visualizer.wiki/results?q=sky",
    "https://www.visualizer.wiki/guide/why-is-the-sky-blue?ref=test",
    "https://www.visualizer.wiki/guide/why-is-the-sky-blue#section",
    "https://www.visualizer.wiki/explained/99-held-draft",
    "https://www.visualizer.wiki/api/analyze",
  ]) {
    assert.throws(() => buildIndexNowPayload([bad], allowedUrls));
  }
});

test("submitIndexNow blocks redirects/non-200 URLs and never allows verification bypass", async () => {
  const empty = await submitIndexNow([], { allowedUrls });
  assert.equal(empty.skipped, true);
  assert.equal(empty.reason, "no_urls");

  const dry = await submitIndexNow(
    ["https://www.visualizer.wiki/guide/why-is-the-sky-blue"],
    { allowedUrls, dryRun: true },
  );
  assert.equal(dry.skipped, true);
  assert.equal(dry.reason, "dry_run");
  assert.equal(dry.urlCount, 1);

  const calls = [];
  const res = await submitIndexNow(
    ["https://www.visualizer.wiki/guide/why-is-the-sky-blue"],
    {
      allowedUrls,
      fetchFn: async (url, init) => {
        calls.push({ url: String(url), method: init?.method ?? "GET", redirect: init?.redirect });
        if (String(url) === INDEXNOW_KEY_LOCATION) {
          return new Response(INDEXNOW_KEY, { status: 200 });
        }
        if (String(url).startsWith("https://www.visualizer.wiki/")) {
          return new Response("ok", { status: 200 });
        }
        return new Response("", { status: 202 });
      },
    },
  );
  assert.equal(res.ok, true);
  assert.equal(res.status, 202);
  assert.equal(calls[0].redirect, "manual");
  assert.equal(calls[1].redirect, "manual");
  assert.equal(calls[2].method, "POST");

  await assert.rejects(
    submitIndexNow(["https://www.visualizer.wiki/guide/why-is-the-sky-blue"], {
      allowedUrls,
      fetchFn: async (url) => {
        if (String(url) === INDEXNOW_KEY_LOCATION) {
          return new Response(INDEXNOW_KEY, { status: 200 });
        }
        return new Response("", { status: 301 });
      },
    }),
    /non-200 or redirect URL/,
  );

  const cliSrc = fs.readFileSync(path.join(process.cwd(), "scripts", "notify-indexnow.mjs"), "utf8");
  assert.ok(!cliSrc.includes("verifyLive: false"));
});
