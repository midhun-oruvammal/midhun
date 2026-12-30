import type { NextConfig } from "next";
import path from "node:path";

const config: NextConfig = {
  poweredByHeader: false,
  // Links shared from the previous version of the site.
  redirects: async () => [
    { source: "/files/Midhun_O_Resume.pdf", destination: "/resume", permanent: false },
    { source: "/files/HomeFinder_demo_working.mov", destination: "/files/homefinder-demo.mp4", permanent: false },
  ],
  turbopack: { root: path.resolve(__dirname) },
};

export default config;
