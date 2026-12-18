import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Zones import downwards only: core ← api ← domain ← site ← app.
const zone = (files, forbidden) => ({
  files,
  rules: {
    "no-restricted-imports": [
      "error",
      {
        paths: [
          {
            name: "zod",
            message:
              'Import from "zod/mini": the full build does not tree-shake and ships to every page.',
          },
        ],
        patterns: [
          ...forbidden.map((target) => ({
            group: [`@/${target}`, `@/${target}/**`],
            message: `This zone must not import from src/${target} (core ← api ← domain ← site ← app).`,
          })),
          {
            regex: "^@/site/components/[^/]+/[^/]+/.+",
            message: "Import the component from its folder (index.ts), not from its inner files.",
          },
        ],
      },
    ],
  },
});

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  zone(["src/**/*.{ts,tsx}"], []),
  zone(["src/core/**/*.{ts,tsx}"], ["api", "domain", "site", "app"]),
  zone(["src/api/**/*.{ts,tsx}"], ["domain", "site", "app"]),
  zone(["src/domain/**/*.{ts,tsx}"], ["site", "app"]),
  zone(["src/site/**/*.{ts,tsx}"], ["app"]),
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
