import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: "/payments",
        destination: "/Payments",
      },
      {
        source: "/Tokenization",
        destination: "/tokenization",
      },
      {
        source: "/Digital-Identity",
        destination: "/digital-identity",
      },
    ];
  },
};

export default nextConfig;
