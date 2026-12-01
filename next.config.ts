import type { NextConfig } from "next";

// GitHub Pages pod /ji_apartment (CUSTOM_DOMAIN=false).
// Lokal / Vercel / vlastni domena (CUSTOM_DOMAIN=true): bez basePath.
const onPages = process.env.GITHUB_ACTIONS === "true";
const customDomain = process.env.CUSTOM_DOMAIN === "true";
const basePath = onPages && !customDomain ? "/ji_apartment" : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(basePath
    ? {
        basePath,
        assetPrefix: basePath,
      }
    : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
