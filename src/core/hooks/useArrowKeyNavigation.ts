"use client";

import { useLayoutEffect } from "react";
import { useLocalizedPush } from "@/core/i18n/navigation";

interface ArrowTargets {
  prev?: string | null;
  next?: string | null;
}

function isInteractiveTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target.closest("input, textarea, select, [role='slider'], [role='listbox'], [role='menu']") !==
      null
  );
}

export function useArrowKeyNavigation({ prev, next }: ArrowTargets) {
  const push = useLocalizedPush();

  // Layout effect: with useEffect the next post is already on screen while the previous
  // one's listener still answers the keys.
  useLayoutEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (isInteractiveTarget(event.target)) return;

      const href = event.key === "ArrowLeft" ? prev : event.key === "ArrowRight" ? next : null;
      if (!href) return;

      event.preventDefault();
      push(href);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [push, prev, next]);
}
