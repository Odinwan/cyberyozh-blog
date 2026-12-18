import { z } from "zod/mini";

export const POSTS_PAGE_SIZE = 12;

export const postSchema = z.object({
  userId: z.int(),
  id: z.int().check(z.positive()),
  title: z.string(),
  body: z.string(),
});

export const postIdSchema = z.pick(postSchema, { id: true });

export type Post = z.infer<typeof postSchema>;

export interface PostsPage {
  posts: Post[];
  total: number;
  nextOffset: number | null;
}
