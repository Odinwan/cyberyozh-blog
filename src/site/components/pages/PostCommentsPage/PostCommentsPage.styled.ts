"use client";

import { styled } from "@mui/material/styles";

export const Root = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(3),

  '& [data-slot="postcomments-card"]': {
    padding: theme.spacing(3),
    border: `1px solid ${theme.palette.divider}`,
    [theme.breakpoints.down("sm")]: { padding: theme.spacing(2) },
  },
  '& [data-slot="postcomments-count"]': { padding: theme.spacing(1, 2) },
  '& [data-slot="postcomments-list"]': { listStyle: "none", margin: 0, padding: 0 },
}));
