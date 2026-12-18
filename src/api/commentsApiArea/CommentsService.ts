import { z } from "zod/mini";
import { ApiClient, type ApiClientContext } from "@/api/ApiClient";
import type { CommentsServiceType } from "./interface";
import { commentSchema, type CreateCommentRequest } from "./types";

export class CommentsService implements CommentsServiceType {
  private readonly api: ApiClient;

  constructor(ctx?: ApiClientContext) {
    this.api = new ApiClient(ctx);
  }

  getComments(postId: number, signal?: AbortSignal) {
    return this.api.get(`/posts/${postId}/comments`, z.array(commentSchema), signal);
  }

  createComment(postId: number, payload: CreateCommentRequest, signal?: AbortSignal) {
    return this.api.post(
      `/posts/${postId}/comments`,
      { ...payload, postId },
      commentSchema,
      signal,
    );
  }
}
