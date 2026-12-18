import type { Post, PostsPage } from "./types";

export type PostsServiceType = {
  getPostsPage(offset: number, signal?: AbortSignal): Promise<PostsPage>;
  getPost(id: number, signal?: AbortSignal): Promise<Post>;
  getPostIds(signal?: AbortSignal): Promise<number[]>;
};
