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
      // These keyword variants have the same search intent as an existing article, so they point to it
      // instead of publishing a near-duplicate page (see docs/audit-2026-11-20-word-counter.md).
      {
        source: "/blog/word-counter-pdf",
        destination: "/blog/pdf-word-counter",
        permanent: true,
      },
      // Merged on November 28, 2026: the two percentage-increase articles answered the same question.
      {
        source: "/blog/percentage-increase-calculator",
        destination: "/blog/how-to-calculate-percentage-increases",
        permanent: true,
      },
      // "word count counter" is a tool search, so the Word Counter itself is its target page.
      {
        source: "/blog/word-count-counter",
        destination: "/word-counter",
        permanent: true,
      },
      {
        source: "/blog/word-counter-books",
        destination: "/blog/word-counter-for-books",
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
