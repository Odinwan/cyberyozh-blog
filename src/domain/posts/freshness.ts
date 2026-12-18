// Seconds. Drive both the Data Cache and React Query's staleTime; routes repeat them as literals.

export const POSTS_TTL = 86_400;

export const COMMENTS_TTL = 3_600;

export const toStaleTime = (seconds: number) => seconds * 1000;
