import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  images: {
    // Project screenshots are the only optimized images; anything else is refused.
    localPatterns: [{ pathname: "/projects/**", search: "" }],
    // 85 keeps small interface text in screenshots legible.
    qualities: [75, 85],
  },
};

export default config;
