import test from "node:test";
import assert from "node:assert/strict";
import {
  TREND_GEOS,
  buildEditorialQueue,
  buildTrendingFeedUrl,
  clampPollIntervalMinutes,
  formatEditorialQueueMarkdown,
  mergeTrendObservations,
  normalizeTopicKey,
  parseTrendsRss,
  parseVolumeBand,
} from "../src/lib/trends/ingestion.ts";

const SAMPLE_US_XML = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:ht="https://trends.google.com/trending/rss" version="2.0">
  <channel>
    <item>
      <title>Total solar eclipse 2027</title>
      <ht:approx_traffic>100,000+</ht:approx_traffic>
      <link>https://trends.google.com/trending/rss?geo=US</link>
      <pubDate>Thu, 31 Dec 2026 10:00:00 -0800</pubDate>
      <ht:news_item>
        <ht:news_item_title>NASA previews August 2027 total solar eclipse path</ht:news_item_title>
        <ht:news_item_url>https://science.nasa.gov/example-eclipse</ht:news_item_url>
        <ht:news_item_source>NASA Science</ht:news_item_source>
      </ht:news_item>
    </item>
    <item>
      <title>Lakers vs Celtics score</title>
      <ht:approx_traffic>500,000+</ht:approx_traffic>
      <pubDate>Thu, 31 Dec 2026 11:00:00 -0800</pubDate>
      <ht:news_item>
        <ht:news_item_title>Lakers vs Celtics highlights and box score</ht:news_item_title>
        <ht:news_item_url>https://example.com/lakers</ht:news_item_url>
        <ht:news_item_source>Sports</ht:news_item_source>
      </ht:news_item>
    </item>
    <item>
      <title>Coronal mass ejection aurora</title>
      <ht:approx_traffic>50,000+</ht:approx_traffic>
      <pubDate>Thu, 31 Dec 2026 09:30:00 -0800</pubDate>
      <ht:news_item>
        <ht:news_item_title>NOAA tracks solar flare and geomagnetic storm watch &amp; aurora</ht:news_item_title>
        <ht:news_item_url>https://www.swpc.noaa.gov/example</ht:news_item_url>
        <ht:news_item_source>NOAA SWPC</ht:news_item_source>
      </ht:news_item>
    </item>
  </channel>
</rss>`;

const SAMPLE_GB_XML = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:ht="https://trends.google.com/trending/rss" version="2.0">
  <channel>
    <item>
      <title>coronal mass ejection aurora</title>
      <ht:approx_traffic>20,000+</ht:approx_traffic>
      <pubDate>Thu, 31 Dec 2026 17:45:00 +0000</pubDate>
      <ht:news_item>
        <ht:news_item_title>UK Met Office aurora alert tonight</ht:news_item_title>
        <ht:news_item_url>https://www.metoffice.gov.uk/example</ht:news_item_url>
        <ht:news_item_source>Met Office</ht:news_item_source>
      </ht:news_item>
    </item>
  </channel>
</rss>`;

test("TREND_GEOS and polling interval clamping enforce 30-60 min bounds", () => {
  assert.deepEqual([...TREND_GEOS], ["US", "IN", "GB", "AE", "CA"]);
  assert.equal(
    buildTrendingFeedUrl("AE"),
    "https://trends.google.com/trending/rss?geo=AE",
  );
  assert.equal(clampPollIntervalMinutes(10), 30);
  assert.equal(clampPollIntervalMinutes(45), 45);
  assert.equal(clampPollIntervalMinutes(120), 60);
  assert.equal(clampPollIntervalMinutes(Number.NaN), 45);
});

test("parseVolumeBand maps approx_traffic into structured search-volume bands", () => {
  assert.equal(parseVolumeBand("100+").band, "<200");
  assert.equal(parseVolumeBand("200+").band, "200+");
  assert.equal(parseVolumeBand("5,000+").band, "5K+");
  assert.equal(parseVolumeBand("50,000+").band, "50K+");
  assert.equal(parseVolumeBand("1,000,000+").band, "1M+");
  assert.equal(parseVolumeBand("1,000,000+").minSearches, 1_000_000);
});

test("parseTrendsRss and mergeTrendObservations dedupe across geos and preserve timestamps", () => {
  const us = parseTrendsRss(SAMPLE_US_XML, "US", "2026-12-31T18:30:00.000Z");
  const gb = parseTrendsRss(SAMPLE_GB_XML, "GB", "2026-12-31T19:00:00.000Z");
  assert.equal(us.length, 3);
  assert.equal(
    us[2].newsItems[0].title,
    "NOAA tracks solar flare and geomagnetic storm watch & aurora",
  );

  const merged = mergeTrendObservations([...us, ...gb]);
  assert.equal(merged.length, 3);
  const cme = merged.find((m) => m.normalizedKey === "coronal mass ejection aurora");
  assert.ok(cme);
  assert.deepEqual(cme.geos, ["US", "GB"]);
  assert.equal(cme.maxVolumeMin, 50_000);
  assert.equal(cme.volumeBand, "50K+");
  assert.equal(cme.firstDetectedAt, "2026-12-31T17:30:00.000Z");
  assert.equal(cme.lastSeenAt, "2026-12-31T19:00:00.000Z");
  assert.equal(cme.newsItems.length, 2);
});

test("buildEditorialQueue ranks novel science topics, flags covered ones, and filters off-topic", () => {
  const us = parseTrendsRss(SAMPLE_US_XML, "US", "2026-12-31T18:30:00.000Z");
  const gb = parseTrendsRss(SAMPLE_GB_XML, "GB", "2026-12-31T19:00:00.000Z");
  const merged = mergeTrendObservations([...us, ...gb]);
  const catalog = [
    {
      kind: "guide",
      slug: "solar-eclipse-2027",
      title: "When are the solar eclipses in 2027?",
      topic: "2027 solar eclipses",
    },
  ];

  const report = buildEditorialQueue(merged, catalog, {
    nowIso: "2026-12-31T19:00:00.000Z",
    pollIntervalMinutes: 45,
    totalRawItems: us.length + gb.length,
  });

  assert.equal(report.queuedCount, 1);
  assert.equal(report.alreadyCoveredCount, 1);
  assert.equal(report.filteredCount, 1);

  assert.equal(report.queue[0].status, "queued-for-claude");
  assert.equal(report.queue[0].normalizedKey, "coronal mass ejection aurora");
  assert.equal(report.queue[0].matchedDomain, "astronomy-space");
  assert.ok(report.queue[0].opportunityScore >= 50);

  const covered = report.queue.find((q) => q.normalizedKey === "total solar eclipse 2027");
  assert.equal(covered?.status, "already-covered");
  assert.equal(covered?.existingMatch?.slug, "solar-eclipse-2027");

  const filtered = report.queue.find((q) => q.normalizedKey === "lakers vs celtics score");
  assert.equal(filtered?.status, "filtered-off-topic");

  const md = formatEditorialQueueMarkdown(report);
  assert.match(md, /Ranked Queue for Claude/);
  assert.match(md, /Never auto-publish/);
});

test("multilingual trends retain distinct keys and dedupe repeated observations", () => {
  assert.equal(normalizeTopicKey("Café"), "cafe");
  assert.equal(normalizeTopicKey("दुष्काळ"), "दुष्काळ");
  assert.notEqual(normalizeTopicKey("й"), normalizeTopicKey("и"));
  const titles = ["दुष्काळ", "भूकंप", "كسوف الشمس", "زلزال", "தமிழ்", "й", "и", "!!!"];
  const xml = "<rss><channel>" + titles.map(title =>
    "<item><title>" + title + "</title><ht:approx_traffic>1,000+</ht:approx_traffic></item>"
  ).join("") + "</channel></rss>";
  const raw = parseTrendsRss(xml, "IN", "2027-01-01T07:00:00.000Z");
  const duplicate = parseTrendsRss("<rss><channel><item><title>كسوف الشمس</title></item></channel></rss>", "AE", "2027-01-01T07:01:00.000Z");
  const merged = mergeTrendObservations([...raw, ...duplicate]);
  assert.equal(merged.length, 7);
  assert.deepEqual(merged.find(t => t.topic === "كسوف الشمس").geos, ["IN", "AE"]);
  assert.ok(merged.every(t => t.normalizedKey));
});

// Synthetic headline fixtures reproduce the false-positive mechanism observed in staging.
test("editorial relevance requires the trend query itself to match the subject", () => {
  const examples = [
    ["icici bank holidays 2027", "Bank holiday calendar and full moon dates"],
    ["gta 6 online release date", "Gaming comparisons with Mars and NASA"],
    ["at the races", "Horse racing calendar and zodiac predictions"],
    ["cryptography", "Post-quantum cryptography research"],
    ["Total solar eclipse 2027", "NASA previews the eclipse"],
  ];
  const xml = "<rss><channel>" + examples.map(([title, headline]) =>
    "<item><title>" + title + "</title><ht:approx_traffic>10,000+</ht:approx_traffic>" +
    "<ht:news_item><ht:news_item_title>" + headline + "</ht:news_item_title>" +
    "<ht:news_item_url>https://example.invalid/fixture</ht:news_item_url></ht:news_item></item>"
  ).join("") + "</channel></rss>";
  const now = "2027-01-01T10:00:00.000Z";
  const report = buildEditorialQueue(mergeTrendObservations(parseTrendsRss(xml, "US", now)), [], { nowIso: now });
  for (const [title] of examples.slice(0, 3)) {
    assert.equal(report.queue.find(q => q.topic === title)?.status, "filtered-off-topic", title);
  }
  for (const [title] of examples.slice(3)) {
    assert.equal(report.queue.find(q => q.topic === title)?.status, "queued-for-claude", title);
  }
  assert.equal(report.queuedCount, 2);
});
