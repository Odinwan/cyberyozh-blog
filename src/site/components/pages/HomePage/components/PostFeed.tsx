"use client";

import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { useApiErrorMessage } from "@/core/errors/resolveApiError";
import type { HomePageState } from "../hooks/useHomePage";
import { PostCard } from "./PostCard";
import { Root } from "./PostFeed.styled";

const focusOnMount = (node: HTMLAnchorElement | null) => node?.focus();

type PostFeedProps = Pick<
  HomePageState,
  "posts" | "total" | "hasMore" | "isLoadingMore" | "loadMoreError" | "firstNewIndex" | "showMore"
>;

export function PostFeed(props: PostFeedProps) {
  const { posts, total, hasMore, isLoadingMore, loadMoreError, firstNewIndex, showMore } = props;
  const { t } = useTranslation("posts");
  const errorMessage = useApiErrorMessage(loadMoreError);

  return (
    <Root>
      <ul data-slot="postfeed-grid">
        {posts.map((post, index) => (
          <li key={post.id}>
            <PostCard post={post} linkRef={index === firstNewIndex ? focusOnMount : undefined} />
          </li>
        ))}
      </ul>

      <div data-slot="postfeed-footer">
        {errorMessage && (
          <Alert severity="error" data-slot="postfeed-error">
            <AlertTitle>{t("feed.loadFailed")}</AlertTitle>
            {errorMessage}
          </Alert>
        )}

        <Typography variant="body2" color="text.secondary" role="status" aria-live="polite">
          {t("feed.status", { shown: posts.length, total })}
        </Typography>

        {hasMore && (
          <Button variant="contained" size="large" onClick={showMore} loading={isLoadingMore}>
            {t("feed.showMore")}
          </Button>
        )}
        {!hasMore && (
          <Typography variant="body2" color="text.secondary">
            {t("feed.end")}
          </Typography>
        )}
      </div>
    </Root>
  );
}
