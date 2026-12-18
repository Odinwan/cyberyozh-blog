"use client";

import NextLink from "next/link";
import { useRouter as useNextRouter } from "next/navigation";
import { useMemo, type ComponentProps } from "react";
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

export function useRouter() {
  const router = useNextRouter();
  const locale = useLocale();

  return useMemo(
    () => ({
      ...router,
      push: (href: string, options?: Parameters<typeof router.push>[1]) =>
        router.push(localizeHref(href, locale), options),
      replace: (href: string, options?: Parameters<typeof router.replace>[1]) =>
        router.replace(localizeHref(href, locale), options),
      prefetch: (href: string) => router.prefetch(localizeHref(href, locale)),
    }),
    [router, locale],
  );
}
