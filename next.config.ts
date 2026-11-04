import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  // Basic security headers for every response. Hosting providers usually add HSTS for HTTPS domains.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
    ];
  },
  // Articles merged into another article keep working: each old URL redirects permanently (308) to the article
  // that now covers it, so links and search results still reach the right content.
  async redirects() {
    return [
      {
        source: "/blog/how-to-generate-a-strong-password",
        destination: "/blog/how-to-create-strong-passwords",
        permanent: true,
      },
      {
        source: "/blog/strong-password-examples-and-suggestions",
        destination: "/blog/how-to-create-strong-passwords",
        permanent: true,
      },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
