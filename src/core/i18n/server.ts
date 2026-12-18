import "server-only";
import { notFound } from "next/navigation";
import type { AppNamespace } from "./resources";
import { isSupportedLocale, type SupportedLocale } from "./localeConfig";
import { i18n } from "./instance";

export function getServerT<N extends AppNamespace>(locale: SupportedLocale, ns: N) {
  return i18n.getFixedT(locale, ns);
}

export async function localeParam(params: Promise<{ locale: string }>): Promise<SupportedLocale> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  return locale;
}
