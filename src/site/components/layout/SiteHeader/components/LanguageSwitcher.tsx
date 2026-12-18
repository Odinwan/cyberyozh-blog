"use client";

import NextLink from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { useTranslation } from "react-i18next";
import { addLocalePrefix, supportedLocales } from "@/core/i18n/localeConfig";
import { useLocale } from "@/core/i18n/useLocale";
import { toPublicPath } from "@/site/routes";
import { Root } from "./LanguageSwitcher.styled";

// Path from the route segments, not usePathname(): behind the rewrite the server sees
// `/ru/posts/1` and the browser `/ru/post-1`, so the links would not hydrate.
export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const locale = useLocale();
  const path = toPublicPath(useSelectedLayoutSegments());

  return (
    <Root aria-label={t("language.label")}>
      {supportedLocales.map((target) => (
        <NextLink
          key={target}
          href={addLocalePrefix(path, target)}
          hrefLang={target}
          lang={target}
          title={i18n.getFixedT(target)("language.switchTo")}
          aria-current={target === locale ? "true" : undefined}
          data-slot="langswitch-link"
        >
          {target}
        </NextLink>
      ))}
    </Root>
  );
}
