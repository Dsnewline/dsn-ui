import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@dsnewline/ui",
    "@dsnewline/utils",
    "@dsnewline/tokens",
    "@dsnewline/themes",
  ],
};

export default nextConfig;
