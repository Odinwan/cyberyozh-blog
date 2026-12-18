"use client";

import Typography from "@mui/material/Typography";
import { useLocale } from "@/core/i18n/useLocale";
import { formatDateTime, formatRelativeTime } from "@/core/utils/time";

export function CommentTime({ date, now }: { date: string; now: number }) {
  const locale = useLocale();
  const value = new Date(date);

  return (
    <Typography
      component="time"
      variant="caption"
      color="text.secondary"
      dateTime={value.toISOString()}
      title={formatDateTime(value, locale)}
    >
      · {formatRelativeTime(value, now, locale)}
    </Typography>
  );
}
