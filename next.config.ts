import type { NextConfig } from "next";

// A pure static export: Vercel serves plain files from its CDN, so there is no
// ISR cache to read from and no functions to invoke. Prerendered pages on a Next
// server build count an ISR read on every edge-cache miss, and crawlers walking
// every component, block, preview and OG image burned through the Hobby quota.
// Redirects and the .md rewrite live in vercel.json, since export mode can't run them.
const nextConfig: NextConfig = {
  output: "export",
};

export default nextConfig;
