import Typography from "@mui/material/Typography";
import type { Post } from "@/api/postsApiArea";
import type { SupportedLocale } from "@/core/i18n/localeConfig";
import { getServerT } from "@/core/i18n/server";
import { capitalize, toParagraphs } from "@/core/utils/text";
import { LinkButton } from "@/site/components/shared/LinkButton";
import { routes } from "@/site/routes";
import { PostCommentsLink } from "./PostCommentsLink";
import { Root } from "./PostArticle.styled";

interface PostArticleProps {
  locale: SupportedLocale;
  post: Post;
  commentsCount: number;
}

export function PostArticle({ locale, post, commentsCount }: PostArticleProps) {
  const t = getServerT(locale, "posts");

  return (
    <Root>
      <Typography variant="eyebrow" color="primary">
        {t("article.meta", { id: post.id, userId: post.userId })}
      </Typography>
      <Typography variant="h3" component="h1" data-slot="postarticle-title">
        {capitalize(post.title)}
      </Typography>
      <Typography variant="articleBody" data-slot="postarticle-body">
        {toParagraphs(post.body).map((paragraph, index) => (
          <p key={index}>{capitalize(paragraph)}</p>
        ))}
      </Typography>
      <div data-slot="postarticle-actions">
        <LinkButton variant="text" href={routes.home()}>
          {t("article.allPosts")}
        </LinkButton>
        <PostCommentsLink postId={post.id} apiCount={commentsCount} />
      </div>
    </Root>
  );
}
