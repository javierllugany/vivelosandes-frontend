/** @type {import('next').NextConfig} */
const withPWA = require('@ducanh2912/next-pwa').default({
  dest: 'public',
  cacheOnFrontEndNav: true,
  aggressiveFrontEndNavCaching: true,
  reloadOnOnline: true,
  swcMinify: true,
  disable: process.env.NODE_ENV === 'development',
  workboxOptions: {
    disableDevLogs: true,
  },
});

const nextConfig = {
  images: {
    domains: ['maps.googleapis.com', 'api.mapbox.com', 'vivelosandes-assets.s3.amazonaws.com'],
  },
  experimental: {
    serverActions: true,
  },
};

module.exports = withPWA(nextConfig);
