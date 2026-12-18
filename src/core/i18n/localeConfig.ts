// No dictionaries, no React: the proxy imports this.

export const defaultLocale = "en";

export const supportedLocales = ["en", "ru"] as const;

export type SupportedLocale = (typeof supportedLocales)[number];

export const ogLocales: Record<SupportedLocale, string> = { en: "en_US", ru: "ru_RU" };

export const LOCALE_HEADER = "x-postfeed-locale";

export function isSupportedLocale(value: string | null | undefined): value is SupportedLocale {
  return supportedLocales.includes(value as SupportedLocale);
}

/** `/ru/post-1` → `ru`; `/post-1` → null. */
export function getLocaleFromPathname(pathname: string): SupportedLocale | null {
  const prefix = /^\/([^/]+)/.exec(pathname)?.[1];
  return isSupportedLocale(prefix) ? prefix : null;
}

/** `/ru/post-1` → `/post-1`, `/ru` → `/`. */
export function stripLocalePrefix(pathname: string): string {
  const locale = getLocaleFromPathname(pathname);
  return locale ? pathname.slice(locale.length + 1) || "/" : pathname;
}

/** The default locale has no prefix: `/post-1` stays, `ru` makes it `/ru/post-1`. */
export function addLocalePrefix(pathname: string, locale: SupportedLocale): string {
  const path = `/${pathname.replace(/^\/+/, "")}`;
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
