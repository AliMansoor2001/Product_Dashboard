/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["fakestoreapi.com"], // whitelist this domain
  },
};

module.exports = nextConfig;
