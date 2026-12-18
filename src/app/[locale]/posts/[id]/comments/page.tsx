import type { Metadata } from "next";
import { getServerT, localeParam } from "@/core/i18n/server";
import { QueryProvider } from "@/core/query/QueryProvider";
import { capitalize } from "@/core/utils/text";
import { getComments } from "@/domain/comments/server";
import { getPostIds, loadPost, postIdParam } from "@/domain/posts/server";
import { PostCommentsPage } from "@/site/components/pages/PostCommentsPage";
import { localeAlternates } from "@/site/lib/metadata";
import { routes } from "@/site/routes";

// Served at /post-{id}-comments and /ru/post-{id}-comments (rewrites in next.config.ts).

// = COMMENTS_TTL; Next requires a literal.
export const revalidate = 3600;

export async function generateStaticParams() {
  const ids = await getPostIds();
  return ids.map((id) => ({ id: String(id) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/posts/[id]/comments">): Promise<Metadata> {
  const locale = await localeParam(params);
  const id = postIdParam((await params).id);
  const [post, comments] = await Promise.all([loadPost(id), getComments(id)]);
  const t = getServerT(locale, "comments");
  const title = capitalize(post.title);

  return {
    title: t("page.metaTitle", { title }),
    description: t("page.metaDescription", { count: comments.length, title }),
    alternates: localeAlternates(routes.postComments(post.id), locale),
  };
}

export default async function Page({ params }: PageProps<"/[locale]/posts/[id]/comments">) {
  const locale = await localeParam(params);
  const id = postIdParam((await params).id);
  const [post, comments] = await Promise.all([loadPost(id), getComments(id)]);

  return (
    <QueryProvider>
      <PostCommentsPage locale={locale} post={post} comments={comments} />
    </QueryProvider>
  );
}
