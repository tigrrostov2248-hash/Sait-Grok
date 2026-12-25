import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep config minimal for stable CI builds
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "crests.football-data.org" },
      { protocol: "https", hostname: "media.api-sports.io" },
    ],
  },
};

export default nextConfig;
