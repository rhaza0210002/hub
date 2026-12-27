import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site entièrement statique, écrit dans `out/` (pour Cloudflare Pages).
  output: "export",
};

export default nextConfig;
