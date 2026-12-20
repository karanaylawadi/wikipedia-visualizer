// In-process request coalescing.
//
// `unstable_cache` stores a resolved value, but it does not coalesce
// concurrent misses: N simultaneous requests for the same uncached topic
// each run the work and each sends its own upstream query. That is the
// shape of a page refresh, a double click, a link prefetch landing next to
// the navigation it predicted, and a crawler fanning out over one topic.
//
// This keeps one in-flight promise per key and hands that same promise to
// every caller who arrives while it is running. Scope is deliberately a
// single process: it removes duplicate work inside one server instance and
// promises nothing across instances. It is not a rate limiter and it does
// not cache — once the work settles the key is released, so the next
// caller either hits the real cache or starts fresh.

const inFlight = new Map<string, Promise<unknown>>();

export function singleFlight<T>(key: string, work: () => Promise<T>): Promise<T> {
  const existing = inFlight.get(key) as Promise<T> | undefined;
  if (existing) return existing;

  let started: Promise<T>;
  try {
    started = work();
  } catch (error) {
    // A synchronous throw never occupied the slot, so nothing to release.
    return Promise.reject(error);
  }

  // A rejection is released like any other settlement. Retaining a failed
  // promise would hand the same failure to every later caller, which is
  // how a transient upstream error turns into a sticky one.
  const tracked: Promise<T> = started.finally(() => {
    if (inFlight.get(key) === tracked) inFlight.delete(key);
  });
  inFlight.set(key, tracked);
  return tracked;
}

// Test-only visibility into the slot table, so a coalescing test can
// assert the key is released rather than inferring it from timing.
export function inFlightKeyCount(): number {
  return inFlight.size;
}
