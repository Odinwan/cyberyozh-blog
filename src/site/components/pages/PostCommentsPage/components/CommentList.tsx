"use client";

import type { ReactNode } from "react";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import type { LocalCommentEntry } from "../lib/orderComments";
import { CommentItem } from "./CommentItem";
import { CommentTime } from "./CommentTime";

interface CommentListProps {
  entries: LocalCommentEntry[];
  count: number;
  lastAddedId: string | null;
  now: number;
  children: ReactNode;
}

export function CommentList({ entries, count, lastAddedId, now, children }: CommentListProps) {
  const { t } = useTranslation("comments");

  return (
    <>
      <Typography variant="h6" component="h2" data-slot="postcomments-count">
        {t("list.count", { count })}
      </Typography>
      <ul data-slot="postcomments-list" aria-live="polite" aria-relevant="additions">
        {/* One element per key: a comment that goes from "Sending…" to "Yours" keeps its
            <li>, so aria-live does not announce it twice. */}
        {entries.map((entry) => (
          <CommentItem
            key={entry.key}
            name={entry.comment.name}
            email={entry.comment.email}
            body={entry.comment.body}
            {...(entry.kind === "pending" && { pending: true, badge: t("item.sending") })}
            {...(entry.kind === "own" && {
              badge: t("item.yours"),
              fresh: entry.key === lastAddedId,
              time: <CommentTime date={entry.comment.createdAt} now={now} />,
            })}
          />
        ))}
        {children}
      </ul>
    </>
  );
}
