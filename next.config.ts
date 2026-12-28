import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  allowedDevOrigins: [
    ".space-z.ai",
    "0.0.0.0",
    "localhost",
    "21.0.3.85",
    "127.0.0.1",
    "preview-chat-",
  ],
};

export default nextConfig;
