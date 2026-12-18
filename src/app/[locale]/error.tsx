"use client";

import { ErrorPage } from "@/site/components/pages/ErrorPage";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorPage onRetry={reset} />;
}
