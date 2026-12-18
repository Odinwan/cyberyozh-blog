import type { ApiClientContext } from "@/api/ApiClient";
import { CommentsService } from "./CommentsService";
import type { CommentsServiceType } from "./interface";

export const commentsApiArea = (ctx?: ApiClientContext): CommentsServiceType =>
  new CommentsService(ctx);

export * from "./types";
export type { CommentsServiceType } from "./interface";
