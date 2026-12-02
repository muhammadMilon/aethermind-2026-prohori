import type { NextConfig } from "next";

// Static mockup: no rewrites, no API routes, no server actions, no env vars.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
