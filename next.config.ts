import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  turbopack: { root: process.cwd() },
  images: { unoptimized: true },
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "query", key: "lang", value: "ar" }],
        destination: "/ar",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [{ source: "/", destination: "/en" }];
  },
  async headers() {
    return [
      ...(process.env.YEBOU_REVIEW === "1"
        ? [
            {
              source: "/:path*",
              headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
            },
          ]
        : []),
      {
        source: "/:file*\\.(webp|png|jpg|avif)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};
export default config;
