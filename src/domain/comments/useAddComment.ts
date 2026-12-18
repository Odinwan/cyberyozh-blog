"use client";

import { useMutation, useMutationState } from "@tanstack/react-query";
import { commentsApiArea, type CreateCommentRequest } from "@/api/commentsApiArea";
import { queryKeys } from "@/core/query/queryKeys";
import { addLocalComment } from "./localComments";

export type CommentDraft = CreateCommentRequest & { localId: string; createdAt: string };

function localId() {
  return (
    globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
}

/**
 * JSONPlaceholder stores nothing: an answered comment moves to the local store. Rejects on
 * failure, so the form can give the text back.
 */
export function useAddComment(postId: number) {
  const mutationKey = queryKeys.mutations.createComment(postId);

  const mutation = useMutation({
    mutationKey,
    mutationFn: ({ name, email, body }: CommentDraft) =>
      commentsApiArea().createComment(postId, { name, email, body }),
    onSuccess: (saved, draft) =>
      addLocalComment(postId, {
        ...saved,
        postId,
        localId: draft.localId,
        createdAt: draft.createdAt,
      }),
  });

  const pending = useMutationState({
    filters: { mutationKey, status: "pending" },
    select: (entry) => entry.state.variables as CommentDraft,
  });

  return {
    addComment: (comment: CreateCommentRequest) =>
      mutation.mutateAsync({ ...comment, localId: localId(), createdAt: new Date().toISOString() }),
    pending,
    error: mutation.error,
    lastAddedId: mutation.isSuccess ? mutation.variables.localId : null,
  };
}
