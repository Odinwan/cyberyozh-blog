import type { ApiClientContext } from "@/api/ApiClient";
import type { PostsServiceType } from "./interface";
import { PostsService } from "./PostsService";

export const postsApiArea = (ctx?: ApiClientContext): PostsServiceType => new PostsService(ctx);

export * from "./types";
export type { PostsServiceType } from "./interface";
