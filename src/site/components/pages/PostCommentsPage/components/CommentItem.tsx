import type { ReactNode } from "react";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import { avatarTones } from "@/core/styles/tokens";
import { capitalize } from "@/core/utils/text";
import { Root } from "./CommentItem.styled";

// No hooks: rendered on the server (API comments) and in the browser (the visitor's).

interface CommentItemProps {
  name: string;
  email: string;
  body: string;
  badge?: string;
  time?: ReactNode;
  fresh?: boolean;
  pending?: boolean;
}

function toneFor(seed: string) {
  let hash = 0;
  for (const char of seed) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  return Math.abs(hash) % avatarTones.length;
}

export function CommentItem({ name, email, body, badge, time, fresh, pending }: CommentItemProps) {
  return (
    <Root aria-busy={pending || undefined} data-fresh={fresh || undefined}>
      <Avatar data-slot="commentitem-avatar" data-tone={toneFor(email)} aria-hidden>
        {email.charAt(0).toUpperCase()}
      </Avatar>
      <div>
        <div data-slot="commentitem-header">
          <Typography variant="subtitle1" component="h3">
            {capitalize(name)}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {email.toLowerCase()}
          </Typography>
          {badge && <Chip label={badge} size="small" color="primary" variant="outlined" />}
          {time}
        </div>
        <Typography data-slot="commentitem-body">{body}</Typography>
      </div>
    </Root>
  );
}
