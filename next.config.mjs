/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Remote gallery thumbnails used on the home page preview.
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
};

export default nextConfig;
