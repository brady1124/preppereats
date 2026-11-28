import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // TEMPORARY: photos are still served from the old GoDaddy site.
    // Run `npm run fetch-images` and switch lib/images.ts to local paths
    // before the GoDaddy plan is cancelled.
    remotePatterns: [{ protocol: "https", hostname: "img1.wsimg.com" }],
  },
};

export default nextConfig;
