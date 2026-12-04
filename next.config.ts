import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Friendly lowercase aliases for the events section.
      { source: "/events", destination: "/All-events", permanent: false },
      { source: "/events/:path*", destination: "/All-events/:path*", permanent: false },
      // Legacy blog URLs from the previous site.
      { source: "/blog", destination: "/blogs", permanent: false },
      { source: "/blog-details/:slug", destination: "/blogs/:slug", permanent: false },
      // Use-case pages moved from /use-cases/* to /usecases/*.
      { source: "/use-cases", destination: "/usecases/payments", permanent: false },
      { source: "/use-cases/:path*", destination: "/usecases/:path*", permanent: false },
      { source: "/usecases", destination: "/usecases/payments", permanent: false },
    ];
  },
};

export default nextConfig;
