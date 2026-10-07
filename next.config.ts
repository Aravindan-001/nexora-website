import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Transpile three.js ecosystem for ESM compatibility
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],

  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // Experimental: optimise package imports
  experimental: {
    optimizePackageImports: ["framer-motion", "gsap"],
  },
};

export default nextConfig;
