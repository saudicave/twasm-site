import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

/**
 * GitHub Pages serves plain files from https://<user>.github.io/<repo>/.
 * When PAGES_BASE_PATH is set (only in the deploy workflow), the site is
 * exported as static HTML under that sub-path. Locally nothing changes.
 */
const basePath = process.env.PAGES_BASE_PATH || "";
const pages = Boolean(basePath);

const nextConfig: NextConfig = {
  ...(pages && {
    output: "export",
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// The static GitHub Pages build has no server, so the admin is left out there.
export default pages ? nextConfig : withPayload(nextConfig);
