import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  assetPrefix: process.env.PREVIEW_URL_PREFIX || "",
};

export default nextConfig;
