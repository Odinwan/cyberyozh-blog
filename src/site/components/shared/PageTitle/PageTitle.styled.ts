"use client";

import { styled } from "@mui/material/styles";

export const Root = styled("header")(({ theme }) => ({
  marginBottom: theme.spacing(4),
  '& [data-slot="pagetitle-subtitle"]': { marginTop: theme.spacing(1) },
}));
