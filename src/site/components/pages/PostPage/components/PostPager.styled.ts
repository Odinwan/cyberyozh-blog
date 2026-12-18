"use client";

import { styled } from "@mui/material/styles";

export const Root = styled("nav")(({ theme }) => ({
  marginTop: theme.spacing(3),
  display: "grid",
  gridTemplateColumns: "1fr auto 1fr",
  alignItems: "center",
  gap: theme.spacing(2),
  "& > :first-child": { justifySelf: "start" },
  "& > :last-child": { justifySelf: "end" },

  '& [data-slot="postpager-hint"]': {
    whiteSpace: "nowrap",
    "@media (hover: none)": { visibility: "hidden" },
    [theme.breakpoints.down("sm")]: { display: "none" },
  },
  "& kbd": {
    display: "inline-block",
    minWidth: 22,
    padding: theme.spacing(0.125, 0.75),
    borderRadius: 6,
    border: `1px solid ${theme.palette.divider}`,
    borderBottomWidth: 2,
    backgroundColor: theme.palette.background.paper,
    font: "inherit",
    textAlign: "center",
  },
}));
