// npm run build:pages makes a folder of plain files for Cloudflare Pages. There,
// redirects and headers come from cloudflare/_redirects and cloudflare/_headers,
// so keep those in step with the lists below.
const pages = process.env.STATIC_EXPORT === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  experimental: {
    // The whole stylesheet is about 8 KB, so send it with the page instead of
    // making the first paint wait for a second request.
    inlineCss: true,
  },
  async headers() {
    return [
      {
        // Keep previews and the vercel.app address out of Google, so they never
        // compete with the real domain.
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        // Versioned folder: see scripts/optimize-art.mjs.
        source: "/art/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    // Addresses used by the earlier owngen.app site. Keep these so existing
    // links and search results still work after the switch.
    const policies = [
      "terms",
      "privacy",
      "refunds",
      "content-policy",
      "complaints",
    ];
    return [
      ...policies.map((p) => ({
        source: `/${p}{.html}?`,
        destination: `/legal/${p}`,
        permanent: true,
      })),
      ...["support", "report-intimate-image"].map((p) => ({
        source: `/${p}.html`,
        destination: `/${p}`,
        permanent: true,
      })),
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
};
if (pages) {
  nextConfig.output = "export";
  delete nextConfig.headers;
  delete nextConfig.redirects;
}
export default nextConfig;
