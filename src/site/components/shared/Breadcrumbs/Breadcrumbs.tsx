"use client";

import MuiBreadcrumbs from "@mui/material/Breadcrumbs";
import MuiLink from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { Link } from "@/core/i18n/navigation";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const { t } = useTranslation();

  return (
    <MuiBreadcrumbs aria-label={t("breadcrumbs.label")} sx={{ mb: 3 }}>
      {items.map((item) => {
        // MUI Breadcrumbs rejects Fragment children, so no `href && …` / `!href && …` pair.
        if (!item.href) {
          return (
            <Typography key={item.label} color="text.primary" aria-current="page">
              {item.label}
            </Typography>
          );
        }
        return (
          <MuiLink
            key={item.label}
            component={Link}
            href={item.href}
            color="inherit"
            underline="hover"
          >
            {item.label}
          </MuiLink>
        );
      })}
    </MuiBreadcrumbs>
  );
}
