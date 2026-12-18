import type { Metadata } from "next";
import {
  addLocalePrefix,
  defaultLocale,
  ogLocales,
  supportedLocales,
  type SupportedLocale,
} from "@/core/i18n/localeConfig";
import { getServerT } from "@/core/i18n/server";
import { colors } from "@/core/styles/tokens";

/** Next replaces `openGraph` whole, so pages that set their own spread this in. */
export function baseOpenGraph(locale: SupportedLocale) {
  return {
    siteName: getServerT(locale, "common")("site.name"),
    locale: ogLocales[locale],
    type: "website" as const,
  };
}

export function localeAlternates(path: string, locale: SupportedLocale): Metadata["alternates"] {
  return {
    canonical: addLocalePrefix(path, locale),
    languages: {
      ...Object.fromEntries(supportedLocales.map((l) => [l, addLocalePrefix(path, l)])),
      "x-default": addLocalePrefix(path, defaultLocale),
    },
  };
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${colors.primary}"/>
      <stop offset="1" stop-color="${colors.secondary}"/>
    </linearGradient>
  </defs>
  <rect width="32" height="32" rx="9" fill="url(#g)"/>
  <text x="16" y="23" text-anchor="middle" font-family="system-ui, sans-serif" font-size="20" font-weight="600" fill="${colors.onPrimary}">¶</text>
</svg>`;

// A data URL, not app/icon.tsx: under a basePath (GitHub Pages) the generated icon link
// left the base path out, and the icon 404'd.
export const siteIcons: Metadata["icons"] = {
  icon: { url: `data:image/svg+xml,${encodeURIComponent(svg)}`, type: "image/svg+xml" },
};
