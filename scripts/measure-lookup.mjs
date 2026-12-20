// Small repeatable cold/warm timing probe for the answer-first lookup path.
//
// Measures the two things the fast path is supposed to guarantee: a cold
// /results render (one Wikipedia query) and a warm one served from the
// six-hour result cache. It also fires a burst of identical concurrent
// requests, which is where duplicate upstream work shows up.
//
// It never touches /api/analyze, so running it costs no AI quota.
//
// Usage: node scripts/measure-lookup.mjs [baseUrl]
//   node scripts/measure-lookup.mjs http://localhost:3000

const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const BURST = 5;

// Fixed topics so two runs compare like for like. The stamp suffix only
// exists to defeat the result cache for the cold measurements.
const COLD_TOPICS = ["Photosynthesis", "Kubernetes", "Mona Lisa"];
const WARM_TOPIC = "Photosynthesis";
const stamp = Date.now();

async function timed(path) {
  const started = performance.now();
  const response = await fetch(base + path, { redirect: "follow" });
  const body = await response.text();
  return {
    ms: Math.round(performance.now() - started),
    status: response.status,
    bytes: body.length,
  };
}

function summarize(label, samples) {
  const times = samples.map((s) => s.ms).sort((a, b) => a - b);
  const median = times[Math.floor(times.length / 2)];
  const statuses = [...new Set(samples.map((s) => s.status))].join(",");
  console.log(
    `${label.padEnd(34)} n=${String(samples.length).padEnd(3)} median=${String(median).padStart(5)}ms  min=${String(times[0]).padStart(5)}ms  max=${String(times[times.length - 1]).padStart(5)}ms  status=${statuses}`,
  );
  return median;
}

async function main() {
  console.log(`\nLookup timing probe — ${base}`);
  console.log(`(no /api/analyze requests are made; no AI quota is spent)\n`);

  // Cold: distinct topics the result cache has never seen.
  const cold = [];
  for (const topic of COLD_TOPICS) {
    cold.push(await timed(`/results?topic=${encodeURIComponent(`${topic} ${stamp}`)}`));
  }
  summarize("lookup cold (uncached topic)", cold);

  // Warm: the same topic repeatedly, served from the result cache.
  await timed(`/results?topic=${encodeURIComponent(WARM_TOPIC)}`);
  const warm = [];
  for (let i = 0; i < 5; i++) {
    warm.push(await timed(`/results?topic=${encodeURIComponent(WARM_TOPIC)}`));
  }
  summarize("lookup warm (cached topic)", warm);

  // Autocomplete, the only other request an ordinary search makes.
  const acCold = [await timed(`/api/autocomplete?q=${encodeURIComponent(`photo ${stamp}`)}`)];
  summarize("autocomplete cold", acCold);
  await timed(`/api/autocomplete?q=photosyn`);
  const acWarm = [];
  for (let i = 0; i < 5; i++) acWarm.push(await timed(`/api/autocomplete?q=photosyn`));
  summarize("autocomplete warm", acWarm);

  // Burst: identical concurrent requests for one uncached topic. Without
  // request coalescing each of these becomes its own Wikipedia query.
  const burstStarted = performance.now();
  const burst = await Promise.all(
    Array.from({ length: BURST }, () =>
      timed(`/results?topic=${encodeURIComponent(`Tide burst ${stamp}`)}`),
    ),
  );
  const burstWall = Math.round(performance.now() - burstStarted);
  summarize(`burst of ${BURST} identical (concurrent)`, burst);
  console.log(`${"burst wall clock".padEnd(34)} ${String(burstWall).padStart(5)}ms total`);
  console.log("");
}

main().catch((error) => {
  console.error("probe failed:", error instanceof Error ? error.message : error);
  process.exit(1);
});
