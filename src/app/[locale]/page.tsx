import type { Metadata } from "next";
import { HydrationBoundary } from "@tanstack/react-query";
import { getServerT, localeParam } from "@/core/i18n/server";
import { QueryProvider } from "@/core/query/QueryProvider";
import { queryKeys } from "@/core/query/queryKeys";
import { seedQueries } from "@/core/query/seed";
import { getPostsPage } from "@/domain/posts/server";
import { HomePage } from "@/site/components/pages/HomePage";
import { localeAlternates } from "@/site/lib/metadata";
import { routes } from "@/site/routes";

export const revalidate = 86400;

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = await localeParam(params);
  const t = getServerT(locale, "posts");
  const siteName = getServerT(locale, "common")("site.name");
  return {
    // The layout's title template does not apply to a page in its own segment.
    title: { absolute: `${t("home.title")} · ${siteName}` },
    alternates: localeAlternates(routes.home(), locale),
  };
}

export default async function Page() {
  const firstPage = await getPostsPage(0);
  const state = seedQueries((client) =>
    client.setQueryData(queryKeys.posts.feed, { pages: [firstPage], pageParams: [0] }),
  );

  return (
    <QueryProvider>
      <HydrationBoundary state={state}>
        <HomePage />
      </HydrationBoundary>
    </QueryProvider>
  );
}
