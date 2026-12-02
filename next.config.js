/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // Old static-site addresses keep working
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/premium.html', destination: '/', permanent: true },
      { source: '/premium', destination: '/', permanent: true },
      { source: '/economy.html', destination: '/economy', permanent: true },
      { source: '/admin.html', destination: '/admin', permanent: true },
    ];
  },
};

module.exports = nextConfig;
