import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Placeholder photos come from Unsplash. Once you switch to your own
    // images in /public, you can remove this.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      // Temporary: Govee product photos used as local placeholders.
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        pathname: "/s/files/1/0512/3489/8105/**",
      },
    ],
  },
};

export default nextConfig;
