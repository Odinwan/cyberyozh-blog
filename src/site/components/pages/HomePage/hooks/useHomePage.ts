"use client";

import { useState } from "react";
import { usePostsFeed } from "@/domain/posts/usePostsFeed";

export type HomePageState = ReturnType<typeof useHomePage>;

export function useHomePage() {
  const feed = usePostsFeed();
  // Focus the first new card, not the button that has moved down the page.
  const [firstNewIndex, setFirstNewIndex] = useState<number | null>(null);

  return {
    ...feed,
    firstNewIndex,
    showMore: () => {
      setFirstNewIndex(feed.posts.length);
      void feed.loadMore();
    },
  };
}
