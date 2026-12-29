import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // Add authorized external image domains here
      // { protocol: "https", hostname: "example.com" },
    ],
  },
};

export default config;
