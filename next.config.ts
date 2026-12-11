import type { NextConfig } from "next";

const imageKitEndpoint = process.env.IMAGEKIT_URL_ENDPOINT;
const imageKitUrl = imageKitEndpoint ? new URL(imageKitEndpoint) : null;
if (imageKitUrl && imageKitUrl.protocol !== "https:") {
  throw new Error("IMAGEKIT_URL_ENDPOINT must use HTTPS.");
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    qualities: [75, 100],
    remotePatterns: imageKitUrl
      ? [
          {
            protocol: "https",
            hostname: imageKitUrl.hostname,
            pathname: `${imageKitUrl.pathname.replace(/\/$/, "")}/**`,
          },
        ]
      : [],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;