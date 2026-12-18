import type { Metadata } from "next";
import { site } from "@/core/config/site";
import { addLocalePrefix } from "@/core/i18n/localeConfig";
import { getServerT, localeParam } from "@/core/i18n/server";
import { capitalize, snippet } from "@/core/utils/text";
import { getComments } from "@/domain/comments/server";
import { getNeighbours, getPostIds, loadPost, postIdParam } from "@/domain/posts/server";
import { PostPage } from "@/site/components/pages/PostPage";
import { baseOpenGraph, localeAlternates } from "@/site/lib/metadata";
import { routes } from "@/site/routes";

// Served at /post-{id} and /ru/post-{id} (rewrites in next.config.ts).

// = COMMENTS_TTL (the page shows the comment count); Next requires a literal.
export const revalidate = 3600;

export async function generateStaticParams() {
  const ids = await getPostIds();
  return ids.map((id) => ({ id: String(id) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/posts/[id]">): Promise<Metadata> {
  const locale = await localeParam(params);
  const post = await loadPost(postIdParam((await params).id));
  const title = capitalize(post.title);
  const description = snippet(post.body, 160);
  const url = addLocalePrefix(routes.post(post.id), locale);

  return {
    title,
    description,
    alternates: localeAlternates(routes.post(post.id), locale),
    openGraph: { ...baseOpenGraph(locale), type: "article", title, description, url },
  };
}

export default async function Page({ params }: PageProps<"/[locale]/posts/[id]">) {
  const locale = await localeParam(params);
  const id = postIdParam((await params).id);
  const [post, comments, neighbours] = await Promise.all([
    loadPost(id),
    getComments(id),
    getNeighbours(id),
  ]);
  const t = getServerT(locale, "posts");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: capitalize(post.title),
    articleBody: post.body,
    url: new URL(addLocalePrefix(routes.post(post.id), locale), site.url).toString(),
    commentCount: comments.length,
    author: { "@type": "Person", name: t("article.author", { userId: post.userId }) },
  };

  return (
    <>
      <PostPage
        locale={locale}
        post={post}
        neighbours={neighbours}
        commentsCount={comments.length}
      />
      <script
        type="application/ld+json"
        // JSON.stringify output with `<` escaped cannot close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
