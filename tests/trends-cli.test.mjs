import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

test("CLI preserves cross-poll state, reports partial feeds and preserves queue on total failure", () => {
  const dir = mkdtempSync(join(tmpdir(), "visualizer-trends-"));
  try {
    const input = join(dir, "feeds");
    mkdirSync(input);
    const state = join(dir, "state.json"), queue = join(dir, "queue.json"), md = join(dir, "queue.md");
    const rss = (name) => `<rss xmlns:ht="https://trends.google.com/trending/rss"><channel><item><title>${name}</title><ht:approx_traffic>5,000+</ht:approx_traffic></item></channel></rss>`;
    const run = () => spawnSync(process.execPath, ["scripts/ingest-trends.mjs", `--offline-dir=${input}`, `--state=${state}`, `--out-json=${queue}`, `--out-md=${md}`], { encoding: "utf8" });
    writeFileSync(join(input, "AE.xml"), rss("aurora solar storm"));
    const first = run();
    assert.equal(first.status, 0, first.stderr);
    const saved = JSON.parse(readFileSync(state, "utf8"));
    assert.deepEqual(saved.failedGeos, ["US", "IN", "GB", "CA"]);
    assert.equal(saved.topics.length, 1);
    writeFileSync(join(input, "GB.xml"), rss("aurora solar storm"));
    const second = run();
    assert.equal(second.status, 0, second.stderr);
    const next = JSON.parse(readFileSync(state, "utf8"));
    assert.equal(next.topics[0].firstDetectedAt, saved.topics[0].firstDetectedAt);
    assert.deepEqual(next.topics[0].geos.sort(), ["AE", "GB"]);
    assert.equal(JSON.parse(readFileSync(queue, "utf8")).degraded, true);
    assert.match(readFileSync(md, "utf8"), /Partial scan/);
    const previousQueue = readFileSync(queue, "utf8");
    rmSync(join(input, "AE.xml")); rmSync(join(input, "GB.xml"));
    const failed = run();
    assert.notEqual(failed.status, 0);
    assert.match(failed.stderr, /previous queue and state preserved/);
    assert.equal(readFileSync(queue, "utf8"), previousQueue);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
