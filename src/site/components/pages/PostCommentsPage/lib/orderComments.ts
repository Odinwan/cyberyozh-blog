import type { Comment } from "@/api/commentsApiArea";
import type { LocalComment } from "@/domain/comments/localComments";
import type { CommentDraft } from "@/domain/comments/useAddComment";

export type LocalCommentEntry =
  | { kind: "pending"; key: string; comment: CommentDraft }
  | { kind: "own"; key: string; comment: LocalComment };

/** No dates in JSONPlaceholder: ids follow posting order. */
export function newestApiFirst(comments: readonly Comment[]): Comment[] {
  return comments.toSorted((a, b) => b.id - a.id);
}

export function orderLocalComments(
  own: readonly LocalComment[],
  pending: readonly CommentDraft[],
): LocalCommentEntry[] {
  // A draft already in the store can still be listed as pending for a moment.
  const stored = new Set(own.map((comment) => comment.localId));

  return [
    ...pending
      .filter((comment) => !stored.has(comment.localId))
      .toReversed()
      .map((comment) => ({ kind: "pending" as const, key: comment.localId, comment })),
    ...own
      .toSorted((a, b) => b.createdAt.localeCompare(a.createdAt))
      .map((comment) => ({ kind: "own" as const, key: comment.localId, comment })),
  ];
}
