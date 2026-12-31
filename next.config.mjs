import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Changes whenever any picture or the brochure changes. lib/asset.js adds it to their
// addresses, so every phone and browser fetches the new file instead of a saved old one.
const assetVersion = () => {
  const hash = createHash("sha256");
  const add = (path) => hash.update(path).update(readFileSync(path));
  readdirSync("public/images", { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile())
    .map((f) => join(f.parentPath, f.name))
    .sort()
    .forEach(add);
  add("public/Win-Process-Control-Engineering-Brochure.pdf");
  return hash.digest("hex").slice(0, 10);
};

/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  env: { NEXT_PUBLIC_ASSET_VERSION: assetVersion() },
  // Pipe Fittings is now a category; its old product pages moved to Couplings and Elbows, Tees & Cross.
  async redirects() {
    const moved = (source, destination) => ({ source: `/products/pipe-fittings${source}`, destination: `/products/${destination}`, permanent: true });
    return [
      moved("", "couplings"),
      moved("/:id(half-coupling|full-coupling|reducer-coupling|union-3-pc)", "couplings/:id"),
      moved("/:id", "elbows-tees-cross/:id"),
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Without a version the browser must check for a newer file; with ?v= it can keep the file.
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] },
      { source: "/images/:path*", has: [{ type: "query", key: "v" }], headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};

export default nextConfig;
