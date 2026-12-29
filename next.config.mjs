/** @type {import('next').NextConfig} */
const nextConfig = {
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      { source: '/', destination: '/claude-360/', permanent: false },
      { source: '/gratuit', destination: '/ressources', permanent: false },
    ];
  },
  async rewrites() {
    return [
      { source: '/claude-360/', destination: '/claude-360/index.html' },
      { source: '/chatgpt-360/', destination: '/chatgpt-360/index.html' },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};
export default nextConfig;
