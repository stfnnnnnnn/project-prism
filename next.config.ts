import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  allowedDevOrigins: ["192.168.100.175"],
  images: {
    // Add remote patterns here if you host assets externally later
    dangerouslyAllowSVG: true,
  }
};

export default nextConfig;