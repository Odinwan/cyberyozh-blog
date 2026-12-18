import type { SupportedLocale } from "./localeConfig";
import { en } from "./locales/en";
import { ru } from "./locales/ru";

export const namespaces = ["common", "posts", "comments", "errors"] as const;

export type AppNamespace = (typeof namespaces)[number];

export const resources: Record<SupportedLocale, Record<AppNamespace, object>> = { en, ru };
