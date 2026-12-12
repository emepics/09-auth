import type { NextConfig } from "next";
const config: NextConfig = {
  experimental: { cpus: 2 },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "ac.goit.global" }],
  },
};
export default config;
