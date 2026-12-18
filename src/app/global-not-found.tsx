import type { Metadata } from "next";
import { headers } from "next/headers";
import { site } from "@/core/config/site";
import { defaultLocale, isSupportedLocale, LOCALE_HEADER } from "@/core/i18n/localeConfig";
import { getServerT } from "@/core/i18n/server";
import { fontVariables } from "@/core/styles/fonts";
import { SiteHeader } from "@/site/components/layout/SiteHeader";
import { NotFoundPage } from "@/site/components/pages/NotFoundPage";
import { siteIcons } from "@/site/lib/metadata";
import { Providers } from "./providers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = getServerT(await requestLocale(), "common");
  // No `robots`: Next marks a 404 noindex itself.
  return { title: `${t("notFound.metaTitle")} · ${t("site.name")}`, icons: siteIcons };
}

async function requestLocale() {
  // A static export has no request to read: GitHub Pages shows the English 404.
  if (site.staticExport) return defaultLocale;
  const locale = (await headers()).get(LOCALE_HEADER);
  return isSupportedLocale(locale) ? locale : defaultLocale;
}

export default async function GlobalNotFound() {
  const locale = await requestLocale();

  return (
    <html lang={locale} className={fontVariables}>
      <body>
        <Providers locale={locale}>
          <SiteHeader />
          <NotFoundPage />
        </Providers>
      </body>
    </html>
  );
}
