import type { NextConfig } from "next";
import { resolve } from "path";

const nextConfig: NextConfig = {
  turbopack: {
    // A stray package-lock.json above this folder makes Next.js guess the wrong workspace root.
    root: import.meta.dirname,
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Force SWR to use the client entry (which has a default export) for server components
      config.resolve.alias = {
        ...(config.resolve.alias || {}),
        swr: resolve(__dirname, "node_modules", "swr", "dist", "index", "index.mjs"),
      };
    }
    return config;
  },
};

export default nextConfig;
