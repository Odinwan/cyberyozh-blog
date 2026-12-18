import type { Post } from "@/api/postsApiArea";
import type { SupportedLocale } from "@/core/i18n/localeConfig";
import { getServerT } from "@/core/i18n/server";
import type { Neighbours } from "@/domain/posts/lib/neighbours";
import { PageContainer } from "@/site/components/layout/PageContainer";
import { Breadcrumbs, type Crumb } from "@/site/components/shared/Breadcrumbs";
import { routes } from "@/site/routes";
import { PostArticle } from "./components/PostArticle";
import { PostPager } from "./components/PostPager";

interface PostPageProps {
  locale: SupportedLocale;
  post: Post;
  neighbours: Neighbours;
  commentsCount: number;
}

export function PostPage({ locale, post, neighbours, commentsCount }: PostPageProps) {
  const t = getServerT(locale, "posts");
  const breadcrumbs: Crumb[] = [
    { label: getServerT(locale, "common")("breadcrumbs.posts"), href: routes.home() },
    { label: t("breadcrumbs.post", { id: post.id }) },
  ];

  return (
    <PageContainer narrow>
      <Breadcrumbs items={breadcrumbs} />
      <PostArticle locale={locale} post={post} commentsCount={commentsCount} />
      <PostPager locale={locale} {...neighbours} />
    </PageContainer>
  );
}
