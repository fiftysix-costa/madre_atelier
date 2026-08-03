import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Nuvemshop serves catalogue images from these CDNs; harmless until the
    // provider is switched on, and avoids a broken-image surprise at go-live.
    remotePatterns: [
      // Host que a loja realmente usa, confirmado na API.
      { protocol: "https", hostname: "dcdn-us.mitiendanube.com" },
      { protocol: "https", hostname: "acdn.mitiendanube.com" },
      { protocol: "https", hostname: "d26lpennugtm8s.cloudfront.net" },
    ],
  },
};

export default nextConfig;
