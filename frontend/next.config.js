const dev = process.env.NODE_ENV !== 'production';

module.exports = {
  reactStrictMode: true,
  async rewrites() {
    if (dev) {
      return [
        { source: '/api/:path*', destination: 'http://localhost:4000/api/:path*' }
      ]
    }
    return [];
  },
};
