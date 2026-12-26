import app from "../.open-next/worker.js";

// This entrypoint is staging-only. Keep all preview content out of search
// indexes, including errors. Leave the production Vercel build untouched.
export default {
  async fetch(request, env, ctx) {
    const response = await app.fetch(request, env, ctx);
    const result = new Response(response.body, response);
    result.headers.set("X-Robots-Tag", "noindex, nofollow");
    return result;
  },
};
