import type { NextConfig } from "next";
import { publicRewrites } from "./src/site/routes";

const nextConfig: NextConfig = {
  output: "standalone",
  // No images on the site: keeps sharp and libvips (~30 MB) out of the standalone output.
  images: { unoptimized: true },
  outputFileTracingExcludes: { "*": ["**/node_modules/sharp/**/*", "**/node_modules/@img/**/*"] },
  async rewrites() {
    return publicRewrites();
  },
  // proxy.ts drops a trailing slash in the same 308 that fixes the rest of the URL.
  skipTrailingSlashRedirect: true,
  reactCompiler: true,
  poweredByHeader: false,
  compiler: {
    // MUI's `styled` comes from @mui/material/styles: listed so SSR and client class ids match.
    styledComponents: {
      topLevelImportPaths: ["styled-components", "@mui/material/styles", "@mui/styled-engine-sc"],
    },
  },
  turbopack: {
    resolveAlias: { "@mui/styled-engine": "@mui/styled-engine-sc" },
  },
  webpack(config) {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@mui/styled-engine": "@mui/styled-engine-sc",
    };
    return config;
  },
  experimental: {
    // The root layout is under [locale], so a URL matching no route needs a global 404.
    globalNotFound: true,
    // Otherwise `/POST-1` or `/RU/post-1` would render a page under a second URL.
    caseSensitiveRoutes: true,
  },
};

export default nextConfig;
