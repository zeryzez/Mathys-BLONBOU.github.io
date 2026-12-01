import type { NextConfig } from "next";

// Export 100 % statique : `npm run build` génère le dossier `out/`,
// servi tel quel par Netlify (ou n'importe quel hébergeur statique).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
