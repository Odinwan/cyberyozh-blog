"use client";

import { useSuspenseInfiniteQuery } from "@tanstack/react-query";
import { postsApiArea } from "@/api/postsApiArea";
import { queryKeys } from "@/core/query/queryKeys";
import { POSTS_TTL, toStaleTime } from "./freshness";

export function usePostsFeed() {
  const query = useSuspenseInfiniteQuery({
    queryKey: queryKeys.posts.feed,
    queryFn: ({ pageParam, signal }) => postsApiArea().getPostsPage(pageParam, signal),
    initialPageParam: 0,
    getNextPageParam: (last) => last.nextOffset ?? undefined,
    staleTime: toStaleTime(POSTS_TTL),
  });

  const { data, hasNextPage, isFetchingNextPage, isFetchNextPageError, error } = query;

  return {
    posts: data.pages.flatMap((page) => page.posts),
    total: data.pages[0]?.total ?? 0,
    hasMore: hasNextPage,
    isLoadingMore: isFetchingNextPage,
    loadMoreError: isFetchNextPageError ? error : null,
    loadMore: async () => {
      if (!hasNextPage || isFetchingNextPage) return;
      await query.fetchNextPage();
    },
  };
}
