import { createInstance, type i18n as I18n } from "i18next";
import { initReactI18next } from "react-i18next";
import { defaultLocale, supportedLocales, type SupportedLocale } from "./localeConfig";
import { namespaces, resources } from "./resources";

// Each render works on a clone pinned to its locale, so concurrent requests in different
// languages never switch each other's language.
export const i18n: I18n = createInstance();

void i18n.use(initReactI18next).init({
  resources,
  lng: defaultLocale,
  fallbackLng: defaultLocale,
  supportedLngs: [...supportedLocales],
  ns: [...namespaces],
  defaultNS: "common",
  initAsync: false,
  returnNull: false,
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});

export function createLocaleInstance(locale: SupportedLocale): I18n {
  return i18n.cloneInstance({ lng: locale, initAsync: false });
}
