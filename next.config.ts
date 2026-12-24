import type { NextConfig } from 'next';

const config: NextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: { root: __dirname },
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'same-origin' },
      ],
    },
    // Keep his photos and videos out of shared caches.
    { source: '/:folder(photos|videos)/:file*', headers: [{ key: 'Cache-Control', value: 'private, max-age=604800' }] },
  ],
};
export default config;
