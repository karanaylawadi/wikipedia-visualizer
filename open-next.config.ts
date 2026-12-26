import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// No R2, KV, or paid cache binding is provisioned. Pre-rendered pages use
// the build's static cache. Dynamic lookup cache performance must be verified
// on Workers before the production cutover.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
