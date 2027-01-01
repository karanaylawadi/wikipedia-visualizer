import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  buildIndexNowPayload,
  mapChangedFilesToUrls,
  submitIndexNow,
} from "../src/lib/indexnow.ts";

test("IndexNow public key file exists in public/ and matches INDEXNOW_KEY", () => {
  const keyFile = path.join(process.cwd(), "public", `${INDEXNOW_KEY}.txt`);
  assert.ok(fs.existsSync(keyFile), `Missing ${keyFile}`);
  assert.equal(fs.readFileSync(keyFile, "utf8").trim(), INDEXNOW_KEY);
});

test("mapChangedFilesToUrls emits only published changed URLs and skips drafts/docs", () => {
  const urls = mapChangedFilesToUrls(
    [
      "content/guides/batch-16/02-how-does-mri-work.json",
      "content/explained/2026-12/02-how-does-the-space-station-stay-cool.json",
      "content/explained/2026-12/99-held-draft.json",
      "docs/seo/topic-hubs-and-internal-links.md",
      "tests/visuals.test.mjs",
      "src/app/featured/page.tsx",
    ],
    {
      guideSlugs: new Set(["how-does-mri-work"]),
      approvedExplainerSlugs: new Set(["how-does-the-space-station-stay-cool"]),
      hubPaths: ["/topics/sun-light-and-colour"],
    },
  );
  assert.deepEqual(urls, [
    "https://www.visualizer.wiki/guide/how-does-mri-work",
    "https://www.visualizer.wiki/explained/how-does-the-space-station-stay-cool",
    "https://www.visualizer.wiki/featured",
  ]);
});

test("buildIndexNowPayload deduplicates and rejects off-origin URLs", () => {
  const payload = buildIndexNowPayload([
    "https://www.visualizer.wiki/guide/why-is-the-sky-blue",
    "https://www.visualizer.wiki/guide/why-is-the-sky-blue",
    "https://evil.example/phish",
  ]);
  assert.equal(payload.keyLocation, INDEXNOW_KEY_LOCATION);
  assert.deepEqual(payload.urlList, [
    "https://www.visualizer.wiki/guide/why-is-the-sky-blue",
  ]);
});

test("submitIndexNow skips empty/dry-run and verifies live 200 before POST", async () => {
  const empty = await submitIndexNow([]);
  assert.equal(empty.skipped, true);
  assert.equal(empty.reason, "no_urls");

  const dry = await submitIndexNow(
    ["https://www.visualizer.wiki/guide/why-is-the-sky-blue"],
    { dryRun: true },
  );
  assert.equal(dry.skipped, true);
  assert.equal(dry.reason, "dry_run");
  assert.equal(dry.urlCount, 1);

  const calls = [];
  const res = await submitIndexNow(
    ["https://www.visualizer.wiki/guide/why-is-the-sky-blue"],
    {
      fetchFn: async (url, init) => {
        calls.push({ url: String(url), method: init?.method ?? "GET" });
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
  assert.equal(calls.length, 3);
  assert.equal(calls[2].method, "POST");

  await assert.rejects(
    submitIndexNow(["https://www.visualizer.wiki/guide/why-is-the-sky-blue"], {
      fetchFn: async (url) => {
        if (String(url) === INDEXNOW_KEY_LOCATION) {
          return new Response(INDEXNOW_KEY, { status: 200 });
        }
        return new Response("not found", { status: 404 });
      },
    }),
    /non-200 URL/,
  );
});
