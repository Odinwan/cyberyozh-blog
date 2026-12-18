import "server-only";
import { notFound } from "next/navigation";
import { postsApiArea } from "@/api/postsApiArea";
import { isNotFound } from "@/core/errors/ApiError";
import { parseId } from "@/core/utils/text";
import { POSTS_TTL } from "./freshness";
import { findNeighbours, type Neighbours } from "./lib/neighbours";

// Not `cacheComponents`: with it a post that was not prerendered streams after the shell,
// so notFound() cannot set the status and /post-999 answers 200 instead of 404.

const cached = (...tags: string[]) => postsApiArea({ next: { revalidate: POSTS_TTL, tags } });

export function getPostsPage(offset: number) {
  return cached("posts").getPostsPage(offset);
}

export function getPostIds() {
  return cached("posts").getPostIds();
}

export async function getNeighbours(id: number): Promise<Neighbours> {
  return findNeighbours(await getPostIds(), id);
}

export function postIdParam(raw: string): number {
  const id = parseId(raw);
  if (id === null) notFound();
  return id;
}

/** An unknown post is the 404 page; other failures throw. */
export async function loadPost(id: number) {
  try {
    return await cached("posts", `post-${id}`).getPost(id);
  } catch (error) {
    if (isNotFound(error)) notFound();
    throw error;
  }
}
