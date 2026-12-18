import { styled } from "@mui/material/styles";

export const Root = styled("section")(({ theme }) => ({
  '& [data-slot="postfeed-grid"]': {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gap: theme.spacing(2.5),
    gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
  },
  '& [data-slot="postfeed-footer"]': {
    marginTop: theme.spacing(5),
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: theme.spacing(2),
  },
  '& [data-slot="postfeed-error"]': { width: "100%", maxWidth: 480 },
}));
