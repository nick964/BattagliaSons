import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Keep resized images cached for 31 days instead of Next 16's 4-hour default.
    // Site photos only change by getting a new filename, so stale copies aren't a concern.
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      // The services page is hidden for now (its code lives in app/_services).
      // Temporary (307) so it can be restored without browsers caching the redirect.
      { source: "/services", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
