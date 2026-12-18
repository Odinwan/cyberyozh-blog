"use client";

import { styled } from "@mui/material/styles";

export const Root = styled("article")(({ theme }) => ({
  padding: theme.spacing(6),
  borderRadius: 20,
  border: `1px solid ${theme.palette.divider}`,
  backgroundColor: theme.palette.background.paper,
  [theme.breakpoints.down("sm")]: { padding: theme.spacing(3) },

  '& [data-slot="postarticle-title"]': { marginTop: theme.spacing(1) },
  '& [data-slot="postarticle-body"]': {
    marginTop: theme.spacing(3),
    "& p": { margin: theme.spacing(0, 0, 2) },
    "& p:first-of-type::first-letter": {
      ...theme.typography.h2,
      float: "left",
      lineHeight: 0.9,
      padding: theme.spacing(0.75, 1, 0, 0),
      color: theme.palette.primary.main,
    },
  },
  '& [data-slot="postarticle-actions"]': {
    marginTop: theme.spacing(4),
    paddingTop: theme.spacing(3),
    borderTop: `1px solid ${theme.palette.divider}`,
    display: "flex",
    flexWrap: "wrap",
    gap: theme.spacing(1.5),
    alignItems: "center",
    justifyContent: "space-between",
  },
}));
