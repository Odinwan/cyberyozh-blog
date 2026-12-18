import { z } from "zod/mini";
import { ApiClient, type ApiClientContext } from "@/api/ApiClient";
import type { PostsServiceType } from "./interface";
import { POSTS_PAGE_SIZE, postIdSchema, postSchema, type PostsPage } from "./types";

export class PostsService implements PostsServiceType {
  private readonly api: ApiClient;

  constructor(ctx?: ApiClientContext) {
    this.api = new ApiClient(ctx);
  }

  async getPostsPage(offset: number, signal?: AbortSignal): Promise<PostsPage> {
    const { data, total } = await this.api.getPage(
      `/posts?_start=${offset}&_limit=${POSTS_PAGE_SIZE}`,
      z.array(postSchema),
      signal,
    );
    const loaded = offset + data.length;
    // No total header (a mirror without it): a short page means the end.
    const size = total ?? (data.length < POSTS_PAGE_SIZE ? loaded : loaded + 1);
    return { posts: data, total: size, nextOffset: loaded < size ? loaded : null };
  }

  getPost(id: number, signal?: AbortSignal) {
    return this.api.get(`/posts/${id}`, postSchema, signal);
  }

  async getPostIds(signal?: AbortSignal) {
    const posts = await this.api.get("/posts", z.array(postIdSchema), signal);
    return posts.map((post) => post.id);
  }
}
