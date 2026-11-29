import type { NextConfig } from "next";

// GitHub Pages only serves static files, so this site is built as a static
// export. It lives at https://orstro.github.io/portfolio/, hence the basePath.
// Keep basePath in sync with src/lib/basePath.ts.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath: "/portfolio",
  trailingSlash: true,
};

export default nextConfig;
