/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/index.html' },
        { source: '/public/hero.webp', destination: '/hero.webp' },
        { source: '/public/index.html', destination: '/index.html' },
      ],
    };
  },
};
export default nextConfig;
