import type { Comment } from "@/api/commentsApiArea";
import type { Post } from "@/api/postsApiArea";
import type { SupportedLocale } from "@/core/i18n/localeConfig";
import { getServerT } from "@/core/i18n/server";
import { capitalize } from "@/core/utils/text";
import { PageContainer } from "@/site/components/layout/PageContainer";
import { Breadcrumbs, type Crumb } from "@/site/components/shared/Breadcrumbs";
import { LinkButton } from "@/site/components/shared/LinkButton";
import { PageTitle } from "@/site/components/shared/PageTitle";
import { routes } from "@/site/routes";
import { newestApiFirst } from "./lib/orderComments";
import { CommentItem } from "./components/CommentItem";
import { CommentsThread } from "./components/CommentsThread";
import { Root } from "./PostCommentsPage.styled";

interface PostCommentsPageProps {
  locale: SupportedLocale;
  post: Post;
  comments: Comment[];
}

export function PostCommentsPage({ locale, post, comments }: PostCommentsPageProps) {
  const t = getServerT(locale, "comments");
  const breadcrumbs: Crumb[] = [
    { label: getServerT(locale, "common")("breadcrumbs.posts"), href: routes.home() },
    {
      label: getServerT(locale, "posts")("breadcrumbs.post", { id: post.id }),
      href: routes.post(post.id),
    },
    { label: t("page.title") },
  ];

  return (
    <PageContainer narrow>
      <Breadcrumbs items={breadcrumbs} />
      <PageTitle
        title={t("page.title")}
        subtitle={t("page.subtitle", { title: capitalize(post.title) })}
      />
      <Root>
        <CommentsThread postId={post.id} apiCount={comments.length}>
          {newestApiFirst(comments).map((comment) => (
            <CommentItem
              key={comment.id}
              name={comment.name}
              email={comment.email}
              body={comment.body}
            />
          ))}
        </CommentsThread>
        <div>
          <LinkButton variant="text" href={routes.post(post.id)}>
            {t("page.back")}
          </LinkButton>
        </div>
      </Root>
    </PageContainer>
  );
}
