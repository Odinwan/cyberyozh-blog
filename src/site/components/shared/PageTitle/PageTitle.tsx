import type { ReactNode } from "react";
import Typography from "@mui/material/Typography";
import { Root } from "./PageTitle.styled";

export function PageTitle({ title, subtitle }: { title: ReactNode; subtitle?: ReactNode }) {
  return (
    <Root>
      <Typography variant="h2" component="h1">
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="lead" color="text.secondary" data-slot="pagetitle-subtitle">
          {subtitle}
        </Typography>
      )}
    </Root>
  );
}
