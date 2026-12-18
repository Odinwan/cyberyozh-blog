import type { Comment, CreateCommentRequest } from "./types";

export type CommentsServiceType = {
  getComments(postId: number, signal?: AbortSignal): Promise<Comment[]>;
  /** JSONPlaceholder answers with `id: 501` but stores nothing. */
  createComment(
    postId: number,
    payload: CreateCommentRequest,
    signal?: AbortSignal,
  ): Promise<Comment>;
};
