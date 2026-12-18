// No dictionaries, no React: the proxy imports this.

export const defaultLocale = "en";

export const supportedLocales = ["en", "ru"] as const;

export type SupportedLocale = (typeof supportedLocales)[number];

export const ogLocales: Record<SupportedLocale, string> = { en: "en_US", ru: "ru_RU" };

export const LOCALE_HEADER = "x-app-locale";

export function isSupportedLocale(value: string | null | undefined): value is SupportedLocale {
  return supportedLocales.includes(value as SupportedLocale);
}

function firstSegment(pathname: string): string {
  return pathname.split("/")[1] ?? "";
}

export function getLocaleFromPathname(pathname: string): SupportedLocale | null {
  const segment = firstSegment(pathname);
  return isSupportedLocale(segment) ? segment : null;
}

export function stripLocalePrefix(pathname: string): string {
  const locale = getLocaleFromPathname(pathname);
  if (!locale) return pathname;
  return pathname.slice(locale.length + 1) || "/";
}

export function addLocalePrefix(pathname: string, locale: SupportedLocale): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (locale === defaultLocale) return normalized;
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}
