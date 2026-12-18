import type { Metadata, Viewport } from "next";
import { site } from "@/core/config/site";
import { supportedLocales } from "@/core/i18n/localeConfig";
import { getServerT, localeParam } from "@/core/i18n/server";
import { fontVariables } from "@/core/styles/fonts";
import { colors } from "@/core/styles/tokens";
import { SiteHeader } from "@/site/components/layout/SiteHeader";
import { baseOpenGraph, siteIcons } from "@/site/lib/metadata";
import { Providers } from "../providers";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = await localeParam(params);
  const t = getServerT(locale, "common");

  return {
    metadataBase: new URL(site.url),
    title: { default: t("site.name"), template: `%s · ${t("site.name")}` },
    description: t("site.description"),
    openGraph: baseOpenGraph(locale),
    icons: siteIcons,
  };
}

export const viewport: Viewport = { themeColor: colors.primary };

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const locale = await localeParam(params);

  return (
    <html lang={locale} className={fontVariables}>
      <body>
        <Providers locale={locale}>
          <SiteHeader />
          {children}
        </Providers>
      </body>
    </html>
  );
}
