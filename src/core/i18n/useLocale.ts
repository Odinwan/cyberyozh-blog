"use client";

import { useTranslation } from "react-i18next";
import { defaultLocale, isSupportedLocale, type SupportedLocale } from "./localeConfig";

export function useLocale(): SupportedLocale {
  const { i18n } = useTranslation();
  return isSupportedLocale(i18n.language) ? i18n.language : defaultLocale;
}
