"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { I18nProvider } from "@/core/i18n/I18nProvider";
import type { SupportedLocale } from "@/core/i18n/localeConfig";
import { StyledRegistry } from "@/core/styles/StyledRegistry";
import { theme } from "@/core/styles/theme";

export function Providers({ locale, children }: { locale: SupportedLocale; children: ReactNode }) {
  return (
    <StyledRegistry>
      <ThemeProvider theme={theme}>
        {/* QueryProvider only on pages that fetch in the browser (feed, comments). */}
        <I18nProvider locale={locale}>{children}</I18nProvider>
      </ThemeProvider>
    </StyledRegistry>
  );
}
