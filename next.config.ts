import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'files.stripe.com' },
      { protocol: 'https', hostname: 'cdn.shopify.com' },
    ],
  },
  transpilePackages: ['three'],
};

export default nextConfig;
