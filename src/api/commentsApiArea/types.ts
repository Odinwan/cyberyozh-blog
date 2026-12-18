import { z } from "zod/mini";

export const commentSchema = z.object({
  // POST echoes postId back as the string it took from the URL.
  postId: z.pipe(z.coerce.number(), z.int()),
  id: z.int(),
  name: z.string(),
  email: z.string(),
  body: z.string(),
});

export type Comment = z.infer<typeof commentSchema>;

export interface CreateCommentRequest {
  name: string;
  email: string;
  body: string;
}
