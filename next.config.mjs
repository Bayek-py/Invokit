/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    // Inline the (small) stylesheet into each page so first paint isn't blocked on a CSS request.
    inlineCss: true,
  },
};

export default nextConfig;
