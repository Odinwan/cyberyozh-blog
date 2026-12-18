import type { Metadata } from "next";
import {
  addLocalePrefix,
  defaultLocale,
  ogLocales,
  supportedLocales,
  type SupportedLocale,
} from "@/core/i18n/localeConfig";
import { getServerT } from "@/core/i18n/server";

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
