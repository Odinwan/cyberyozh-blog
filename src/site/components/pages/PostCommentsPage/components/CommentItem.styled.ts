"use client";

import { styled } from "@mui/material/styles";

export const Root = styled("li")(({ theme }) => ({
  display: "grid",
  // A 1fr column grows to its longest word; minmax(0, 1fr) plus `anywhere` wraps a long
  // name, email or link instead of widening the page.
  gridTemplateColumns: "auto minmax(0, 1fr)",
  overflowWrap: "anywhere",
  gap: theme.spacing(2),
  padding: theme.spacing(2.5, 2),
  borderRadius: theme.shape.borderRadius,
  "& + &": { borderTop: `1px solid ${theme.palette.divider}` },
  '&[aria-busy="true"]': { opacity: 0.6 },
  '&[data-fresh="true"]': { animation: "comment-flash 2.4s ease-out" },
  "@media (prefers-reduced-motion: reduce)": { animation: "none" },

  '& [data-slot="commentitem-avatar"]': {
    width: 40,
    height: 40,
    ...Object.fromEntries(
      theme.palette.avatarTones.map((tone, index) => [
        `&[data-tone="${index}"]`,
        { backgroundColor: tone },
      ]),
    ),
  },
  '& [data-slot="commentitem-header"]': {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "baseline",
    columnGap: theme.spacing(1),
  },
  '& [data-slot="commentitem-body"]': {
    marginTop: theme.spacing(0.75),
    whiteSpace: "pre-line",
  },
}));
