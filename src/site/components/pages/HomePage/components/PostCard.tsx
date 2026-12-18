"use client";

import type { Ref } from "react";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import type { Post } from "@/api/postsApiArea";
import { Link } from "@/core/i18n/navigation";
import { capitalize, snippet } from "@/core/utils/text";
import { routes } from "@/site/routes";
import { Root } from "./PostCard.styled";

interface PostCardProps {
  post: Post;
  linkRef?: Ref<HTMLAnchorElement>;
}

export function PostCard({ post, linkRef }: PostCardProps) {
  const { t } = useTranslation("posts");

  return (
    <Root>
      <Link href={routes.post(post.id)} ref={linkRef} data-slot="postcard-link">
        <Typography variant="eyebrow" color="primary">
          {t("card.label", { id: post.id })}
        </Typography>
        <Typography variant="h6" component="h2">
          {capitalize(post.title)}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {snippet(post.body)}
        </Typography>
        <Typography variant="button" color="primary" data-slot="postcard-more" aria-hidden>
          {t("card.readMore")}
        </Typography>
      </Link>
    </Root>
  );
}
