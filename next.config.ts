import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/amyrel-website",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
