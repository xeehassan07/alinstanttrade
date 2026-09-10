import type { NextConfig } from "next";

/**
 * Security headers only - caching is intentionally disabled.
 * Every response is served fresh (`no-store`), so browsers and CDNs never
 * cache HTML, JS, CSS or fonts.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const noStore = { key: "Cache-Control", value: "no-store" };

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [noStore, ...securityHeaders],
      },
      {
        source: "/_next/static/:path*",
        headers: [noStore, ...securityHeaders],
      },
    ];
  },
};

export default nextConfig;
