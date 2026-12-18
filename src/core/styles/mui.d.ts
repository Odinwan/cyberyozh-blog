import "@mui/material/styles";
import "@mui/material/Typography";
import type { CSSProperties } from "react";

declare module "@mui/material/styles" {
  interface Palette {
    avatarTones: readonly string[];
  }
  interface PaletteOptions {
    avatarTones?: readonly string[];
  }

  interface TypographyVariants {
    brand: CSSProperties;
    eyebrow: CSSProperties;
    lead: CSSProperties;
    articleBody: CSSProperties;
  }
  interface TypographyVariantsOptions {
    brand?: CSSProperties;
    eyebrow?: CSSProperties;
    lead?: CSSProperties;
    articleBody?: CSSProperties;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    brand: true;
    eyebrow: true;
    lead: true;
    articleBody: true;
  }
}
