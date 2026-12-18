import type { NextConfig } from "next";
import { parseServerEnv } from "./src/core/config/env";
import { publicRewrites } from "./src/site/routes";

const { STATIC_EXPORT, BASE_PATH } = parseServerEnv({
  STATIC_EXPORT: process.env.STATIC_EXPORT,
  BASE_PATH: process.env.BASE_PATH,
});

const nextConfig: NextConfig = {
  // GitHub Pages gets plain files; everywhere else the Node server with proxy and ISR.
  output: STATIC_EXPORT ? "export" : "standalone",
  basePath: BASE_PATH,
  // No images on the site: keeps sharp and libvips (~30 MB) out of the standalone output.
  images: { unoptimized: true },
  outputFileTracingExcludes: { "*": ["**/node_modules/sharp/**/*", "**/node_modules/@img/**/*"] },
  ...(!STATIC_EXPORT && {
    async rewrites() {
      return publicRewrites();
    },
  }),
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
