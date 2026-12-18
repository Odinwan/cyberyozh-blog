import { styled } from "@mui/material/styles";

export const Root = styled("nav")(({ theme }) => ({
  display: "inline-flex",
  padding: 3,
  borderRadius: 999,
  border: `1px solid ${theme.palette.divider}`,
  backgroundColor: theme.palette.background.paper,

  '& [data-slot="langswitch-link"]': {
    ...theme.typography.caption,
    padding: theme.spacing(0.5, 1.25),
    borderRadius: 999,
    color: theme.palette.text.secondary,
    textDecoration: "none",
    textTransform: "uppercase",
    "&:hover": { color: theme.palette.text.primary },
    "&:focus-visible": { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 1 },
    '&[aria-current="true"]': {
      color: theme.palette.primary.contrastText,
      backgroundColor: theme.palette.primary.main,
    },
  },
}));
