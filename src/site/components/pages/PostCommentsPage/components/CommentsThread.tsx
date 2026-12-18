"use client";

import type { ReactNode } from "react";
import Paper from "@mui/material/Paper";
import { useCommentsThread } from "../hooks/useCommentsThread";
import { CommentForm } from "./CommentForm";
import { CommentList } from "./CommentList";

interface CommentsThreadProps {
  postId: number;
  apiCount: number;
  children: ReactNode;
}

export function CommentsThread({ postId, apiCount, children }: CommentsThreadProps) {
  const thread = useCommentsThread(postId);

  return (
    <>
      <Paper data-slot="postcomments-card">
        <CommentForm onSubmit={thread.addComment} errorMessage={thread.errorMessage} />
      </Paper>
      <Paper data-slot="postcomments-card">
        <CommentList
          entries={thread.entries}
          count={apiCount + thread.ownCount}
          lastAddedId={thread.lastAddedId}
          now={thread.now}
        >
          {children}
        </CommentList>
      </Paper>
    </>
  );
}
