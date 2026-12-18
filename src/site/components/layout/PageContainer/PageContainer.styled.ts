"use client";

import { styled } from "@mui/material/styles";

export const Root = styled("main", {
  shouldForwardProp: (prop) => !String(prop).startsWith("$"),
})<{ $narrow?: boolean }>(({ theme, $narrow }) => ({
  maxWidth: $narrow ? 760 : 1120,
  margin: "0 auto",
  padding: theme.spacing(5, 3, 10),
  [theme.breakpoints.down("sm")]: { padding: theme.spacing(3, 2, 8) },
}));
