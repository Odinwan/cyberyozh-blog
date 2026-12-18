"use client";

import { useArrowKeyNavigation } from "@/core/hooks/useArrowKeyNavigation";
import { routes } from "@/site/routes";

interface PostArrowKeysProps {
  prevId: number | null;
  nextId: number | null;
}

export function PostArrowKeys({ prevId, nextId }: PostArrowKeysProps) {
  useArrowKeyNavigation({
    prev: prevId === null ? null : routes.post(prevId),
    next: nextId === null ? null : routes.post(nextId),
  });
  return null;
}
