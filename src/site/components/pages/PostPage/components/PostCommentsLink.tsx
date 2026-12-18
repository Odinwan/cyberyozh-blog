"use client";

import { useTranslation } from "react-i18next";
import { useLocalComments } from "@/domain/comments/localComments";
import { LinkButton } from "@/site/components/shared/LinkButton";
import { routes } from "@/site/routes";

interface PostCommentsLinkProps {
  postId: number;
  apiCount: number;
}

export function PostCommentsLink({ postId, apiCount }: PostCommentsLinkProps) {
  const { t } = useTranslation("posts");
  const ownCount = useLocalComments(postId).length;

  return (
    <LinkButton variant="contained" size="large" href={routes.postComments(postId)}>
      {t("article.comments", { count: apiCount + ownCount })}
    </LinkButton>
  );
}
