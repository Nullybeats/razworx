import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes plain HTML/CSS/JS to ./out,
  // which can be hosted on any static host or CDN.
  output: "export",
  images: { unoptimized: true },
  // Keep PostHog's trailing-slash API paths (/ingest/e/) from being redirected.
  skipTrailingSlashRedirect: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
