import type { Metadata } from "next";
import { headers } from "next/headers";
import { defaultLocale, isSupportedLocale, LOCALE_HEADER } from "@/core/i18n/localeConfig";
import { getServerT } from "@/core/i18n/server";
import { fontVariables } from "@/core/styles/fonts";
import { SiteHeader } from "@/site/components/layout/SiteHeader";
import { NotFoundPage } from "@/site/components/pages/NotFoundPage";
import { Providers } from "./providers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = getServerT(await requestLocale(), "common");
  // No `robots`: Next marks a 404 noindex itself.
  return { title: `${t("notFound.metaTitle")} · ${t("site.name")}` };
}

async function requestLocale() {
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
