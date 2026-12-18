"use client";

import { useApiErrorMessage } from "@/core/errors/resolveApiError";
import { useNow } from "@/core/hooks/useNow";
import { useAddComment } from "@/domain/comments/useAddComment";
import { useLocalComments } from "@/domain/comments/localComments";
import { orderLocalComments } from "../lib/orderComments";

export function useCommentsThread(postId: number) {
  const ownComments = useLocalComments(postId);
  const { addComment, pending, error, lastAddedId } = useAddComment(postId);

  return {
    entries: orderLocalComments(ownComments, pending),
    ownCount: ownComments.length,
    lastAddedId,
    addComment,
    errorMessage: useApiErrorMessage(error),
    now: useNow(),
  };
}
