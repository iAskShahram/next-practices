import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  output: "standalone",

  typescript: {
    ignoreBuildErrors: true,
  },
  /**
   ** cacheComponents: 
   ** This flag controls the ppr, useCache, and dynamicIO flags as a single, unified configuration.
   */
  cacheComponents: true,

  experimental: {
    webpackBuildWorker: true,
    parallelServerBuildTraces: true,
    parallelServerCompiles: true,
  },
};

export default nextConfig;
