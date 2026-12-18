import { alpha, styled } from "@mui/material/styles";

export const Root = styled("article")(({ theme }) => ({
  height: "100%",
  borderRadius: theme.shape.borderRadius,
  border: `1px solid ${theme.palette.divider}`,
  backgroundColor: theme.palette.background.paper,
  transition: theme.transitions.create(["transform", "box-shadow", "border-color"], {
    duration: theme.transitions.duration.short,
  }),
  "&:hover, &:focus-within": {
    transform: "translateY(-2px)",
    borderColor: theme.palette.primary.light,
    boxShadow: `0 12px 32px -16px ${alpha(theme.palette.primary.main, 0.35)}`,
  },
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
    "&:hover, &:focus-within": { transform: "none" },
  },

  '& [data-slot="postcard-link"]': {
    display: "flex",
    flexDirection: "column",
    gap: theme.spacing(1.5),
    height: "100%",
    padding: theme.spacing(3),
    color: "inherit",
    textDecoration: "none",
    borderRadius: "inherit",
    "&:focus-visible": { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 2 },
  },
  '& [data-slot="postcard-more"]': { marginTop: "auto" },
}));
