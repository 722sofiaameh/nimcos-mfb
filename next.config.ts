import { existsSync } from "node:fs";
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
const PRODUCTION_HOST = "nimcosmfb.com";
const notProductionHost = [{ type: "host" as const, value: PRODUCTION_HOST.replaceAll(".", "\\.") }];

// Turn on (ENFORCE_DOMAIN=1 in Vercel) only once the domain serves this site. Until then a
// permanent redirect would send every visitor to an address that doesn't load.
const enforceDomain = process.env.ENFORCE_DOMAIN === "1" && process.env.VERCEL_ENV === "production";

function notifyOrigin(): string {
  const endpoint = process.env.NOTIFY_ENDPOINT || process.env.NEXT_PUBLIC_NOTIFY_ENDPOINT || "";
  return URL.canParse(endpoint) ? new URL(endpoint).origin : "";
}

// Resolved here, not in the component: pages revalidate at runtime, where public/ isn't on disk on Vercel.
function regulatorLogo(name: string): string {
  const file = [`${name}.svg`, `${name}.png`].find((candidate) => existsSync(`public/regulators/${candidate}`));
  return file ? `/regulators/${file}` : "";
}

// Pages are prerendered, so inline scripts can't carry a per-request nonce.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' ${notifyOrigin()}${isDev ? " ws:" : ""}`.trim(),
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  env: {
    REGULATOR_LOGO_CBN: regulatorLogo("cbn"),
    REGULATOR_LOGO_NDIC: regulatorLogo("ndic"),
  },
  cacheComponents: true,
  experimental: {
    inlineCss: true,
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
  async redirects() {
    if (!enforceDomain) return [];
    return [
      {
        source: "/:path*",
        missing: notProductionHost,
        destination: `https://${PRODUCTION_HOST}/:path*`,
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/:path*",
        missing: notProductionHost,
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
