"use client";

import { useMemo, type ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import { createLocaleInstance } from "./instance";
import type { SupportedLocale } from "./localeConfig";

interface I18nProviderProps {
  locale: SupportedLocale;
  children: ReactNode;
}

/** Pinned to the route's locale: changeLanguage would update components mid-render. */
export function I18nProvider({ locale, children }: I18nProviderProps) {
  const instance = useMemo(() => createLocaleInstance(locale), [locale]);
  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}
