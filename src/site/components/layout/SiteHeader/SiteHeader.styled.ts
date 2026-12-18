import { alpha, styled } from "@mui/material/styles";

export const Root = styled("header")(({ theme }) => ({
  position: "sticky",
  top: 0,
  zIndex: theme.zIndex.appBar,
  backdropFilter: "saturate(180%) blur(12px)",
  backgroundColor: alpha(theme.palette.background.default, 0.8),
  borderBottom: `1px solid ${theme.palette.divider}`,

  '& [data-slot="siteheader-inner"]': {
    maxWidth: 1120,
    margin: "0 auto",
    padding: theme.spacing(1.75, 3),
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(2),
  },
  '& [data-slot="siteheader-logo"]': {
    display: "inline-flex",
    alignItems: "center",
    gap: theme.spacing(1),
    marginRight: "auto",
    color: theme.palette.text.primary,
    textDecoration: "none",
    "& b": { color: theme.palette.primary.main },
  },
  '& [data-slot="siteheader-mark"]': {
    width: 28,
    height: 28,
    borderRadius: 8,
    display: "grid",
    placeItems: "center",
    color: theme.palette.primary.contrastText,
    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
  },
}));
