/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "drumtin.s3-tastewp.com",
      },
    ],
  },
};

export default nextConfig;
