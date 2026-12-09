import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents / partialPrefetching are off: OpenNext on Cloudflare doesn't
  // support them yet (requests after the first failed with a 500 in workerd).
  // The homepage is fully static, so nothing is lost.
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80],
  },
};

export default nextConfig;
