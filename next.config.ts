import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    dangerouslyAllowSVG: true,
    unoptimized: true, // Disable image optimization for static export
  },
  assetPrefix: "/", // Ensure relative paths for assets
};

export default nextConfig;
