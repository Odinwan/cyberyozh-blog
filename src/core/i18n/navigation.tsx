"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";
import { addLocalePrefix, getLocaleFromPathname, type SupportedLocale } from "./localeConfig";
import { useLocale } from "./useLocale";

// Paths come in without a locale (`routes.post(1)`); the prefix is added here.

export function localizeHref(href: string, locale: SupportedLocale): string {
  const [, pathname = "", suffix = ""] = /^([^?#]*)(.*)$/.exec(href) ?? [];
  if (!pathname.startsWith("/") || pathname.startsWith("//")) return href;
  if (getLocaleFromPathname(pathname)) return href;
  return addLocalePrefix(pathname, locale) + suffix;
}

type LinkProps = Omit<ComponentProps<typeof NextLink>, "href"> & { href: string };

export function Link({ href, ...props }: LinkProps) {
  const locale = useLocale();
  return <NextLink href={localizeHref(href, locale)} {...props} />;
}

/** router.push for a path without a locale, as `routes` builds them. */
export function useLocalizedPush() {
  const router = useRouter();
  const locale = useLocale();
  return (href: string) => router.push(localizeHref(href, locale));
}
