/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow cricket API images and common CDN domains
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
    // Optimize images for mobile
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128],
  },
  // Compress responses
  compress: true,
  // Strict mode for catching bugs early
  reactStrictMode: true,
  // Reduce bundle by externalizing server-only packages
  experimental: {
    optimizePackageImports: ["clsx"],
  },
};

module.exports = nextConfig;
