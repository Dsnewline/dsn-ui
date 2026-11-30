import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@dsnewline/ui",
    "@dsnewline/utils",
    "@dsnewline/hooks",
    "@dsnewline/icons",
    "@dsnewline/tokens",
    "@dsnewline/themes",
    "@dsnewline/mcp",
  ],
  reactStrictMode: true,
};

export default nextConfig;
