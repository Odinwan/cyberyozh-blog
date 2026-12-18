import { QueryClient, isServer } from "@tanstack/react-query";
import { ApiError } from "@/core/errors/ApiError";

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      // The default "online" mode pauses offline: Show more would do nothing and a comment
      // would hang in "Sending…" until the tab reconnects. Here both fail with a message.
      queries: {
        staleTime: 30_000,
        gcTime: 5 * 60_000,
        // After a 10 s timeout a retry would double the wait: the button is there to try again.
        retry: (failures, error) =>
          failures < 1 && !(error instanceof ApiError && error.code === "TIMEOUT"),
        networkMode: "always",
      },
      mutations: { networkMode: "always" },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

export function getQueryClient(): QueryClient {
  if (isServer) return makeQueryClient();
  browserQueryClient ??= makeQueryClient();
  return browserQueryClient;
}
