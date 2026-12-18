"use client";

import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { Link } from "@/core/i18n/navigation";
import { routes } from "@/site/routes";
import { LanguageSwitcher } from "./components/LanguageSwitcher";
import { Root } from "./SiteHeader.styled";

export function SiteHeader() {
  const { t } = useTranslation();

  return (
    <Root>
      <div data-slot="siteheader-inner">
        <Link href={routes.home()} data-slot="siteheader-logo" aria-label={t("site.home")}>
          <Typography variant="subtitle1" component="span" data-slot="siteheader-mark" aria-hidden>
            ¶
          </Typography>
          <Typography variant="brand">
            Post<b>feed</b>
          </Typography>
        </Link>
        <LanguageSwitcher />
      </div>
    </Root>
  );
}
