import "server-only";
import { commentsApiArea } from "@/api/commentsApiArea";
import { COMMENTS_TTL } from "@/domain/posts/freshness";

export function getComments(postId: number) {
  return commentsApiArea({
    next: { revalidate: COMMENTS_TTL, tags: [`post-${postId}-comments`] },
  }).getComments(postId);
}
