export const queryKeys = {
  posts: {
    feed: ["posts", "feed"] as const,
  },
  mutations: {
    createComment: (postId: number) => ["comments", "create", postId] as const,
  },
} as const;
