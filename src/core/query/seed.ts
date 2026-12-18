import { QueryClient, dehydrate, type DehydratedState } from "@tanstack/react-query";

/** Same key and data shape as the client query, or the hook refetches after hydration. */
export function seedQueries(fill: (client: QueryClient) => void): DehydratedState {
  const client = new QueryClient();
  fill(client);
  return dehydrate(client);
}
