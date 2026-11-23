import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The services page is hidden for now (its code lives in app/_services).
      // Temporary (307) so it can be restored without browsers caching the redirect.
      { source: "/services", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
