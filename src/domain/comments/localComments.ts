import { useSyncExternalStore } from "react";
import { z } from "zod/mini";
// From types, not the area's index: that one would bring the API client to the post page.
import { commentSchema } from "@/api/commentsApiArea/types";

const localCommentSchema = z.extend(commentSchema, {
  localId: z.string(),
  createdAt: z.string(),
});
export type LocalComment = z.infer<typeof localCommentSchema>;

const EMPTY: LocalComment[] = [];
const keyFor = (postId: number) => `postfeed:comments:${postId}`;
const listeners = new Set<() => void>();
const snapshots = new Map<number, { raw: string | null; value: LocalComment[] }>();

function readRaw(postId: number): string | null {
  try {
    return window.localStorage.getItem(keyFor(postId));
  } catch {
    return null;
  }
}

function parse(raw: string | null): LocalComment[] {
  if (!raw) return EMPTY;
  try {
    const result = z.array(localCommentSchema).safeParse(JSON.parse(raw));
    return result.success ? result.data : EMPTY;
  } catch {
    return EMPTY;
  }
}

/** Same array instance while storage is unchanged, as useSyncExternalStore requires. */
export function getLocalComments(postId: number): LocalComment[] {
  const raw = readRaw(postId);
  const cached = snapshots.get(postId);
  if (cached && cached.raw === raw) return cached.value;
  const value = parse(raw);
  snapshots.set(postId, { raw, value });
  return value;
}

export function addLocalComment(postId: number, comment: LocalComment) {
  const next = [...getLocalComments(postId), comment];
  try {
    window.localStorage.setItem(keyFor(postId), JSON.stringify(next));
  } catch {
    // Storage full or disabled (private mode): keep the comment for this page view only.
    snapshots.set(postId, { raw: readRaw(postId), value: next });
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

export function useLocalComments(postId: number): LocalComment[] {
  return useSyncExternalStore(
    subscribe,
    () => getLocalComments(postId),
    () => EMPTY,
  );
}
