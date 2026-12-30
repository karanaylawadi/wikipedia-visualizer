import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Inline the staging-only explainer preview flag at build time, so the
  // Cloudflare Worker renders exactly what the build prerendered. Unset or
  // anything but "1" keeps drafts off (fail closed).
  env: {
    EXPLAINERS_PREVIEW: process.env.EXPLAINERS_PREVIEW === "1" ? "1" : "",
  },
};

export default nextConfig;
