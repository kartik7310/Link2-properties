import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "i.pravatar.cc",
      "realestics.temptics.com",
      "images.unsplash.com",
      "randomuser.me"
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
    ],
  },
  /* config options here */
};

export default nextConfig;
