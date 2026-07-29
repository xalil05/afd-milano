import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Performance
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [375, 640, 768, 1024, 1440, 1920],
  },

  // Cache & Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },

  // Compression
  compress: true,

  // Experimental
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },

  // Production-only settings
  ...(process.env.NODE_ENV === 'production' && {
    poweredByHeader: false,
    reactStrictMode: true,
  }),
};

export default nextConfig;
