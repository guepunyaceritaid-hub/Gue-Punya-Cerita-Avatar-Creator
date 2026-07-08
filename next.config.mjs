/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // avatar layer PNGs are served statically from /public/assets
  },
};

export default nextConfig;
