import type { MetadataRoute } from "next";
import { site } from "@/core/config/site";
import { addLocalePrefix, supportedLocales } from "@/core/i18n/localeConfig";
import { getPostIds } from "@/domain/posts/server";
import { routes } from "@/site/routes";

type Entry = MetadataRoute.Sitemap[number];

const absolute = (path: string) => new URL(path, site.url).toString();

function localized(path: string, extra: Omit<Entry, "url" | "alternates">): Entry[] {
  const languages = Object.fromEntries(
    supportedLocales.map((locale) => [locale, absolute(addLocalePrefix(path, locale))]),
  );
  return supportedLocales.map((locale) => ({
    url: absolute(addLocalePrefix(path, locale)),
    alternates: { languages },
    ...extra,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const ids = await getPostIds();

  return [
    ...localized(routes.home(), { changeFrequency: "daily", priority: 1 }),
    ...ids.flatMap((id) => [
      ...localized(routes.post(id), { changeFrequency: "weekly", priority: 0.8 }),
      ...localized(routes.postComments(id), { changeFrequency: "daily", priority: 0.5 }),
    ]),
  ];
}
