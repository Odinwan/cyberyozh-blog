import { createTheme } from "@mui/material/styles";
import { avatarTones, colors, fonts } from "./tokens";

const base = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
    primary: {
      main: colors.primary,
      dark: colors.primaryDark,
      light: colors.primaryLight,
      contrastText: colors.onPrimary,
    },
    secondary: { main: colors.secondary },
    background: { default: colors.background, paper: colors.surface },
    text: { primary: colors.textPrimary, secondary: colors.textSecondary },
    divider: colors.divider,
    avatarTones,
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: fonts.sans,
    h1: { fontFamily: fonts.display, fontWeight: 600, letterSpacing: "-0.02em" },
    h2: { fontFamily: fonts.display, fontWeight: 600, letterSpacing: "-0.01em" },
    h3: { fontFamily: fonts.display, fontWeight: 600, letterSpacing: "-0.01em" },
    h6: { fontWeight: 500, lineHeight: 1.3 },
    subtitle1: { fontWeight: 600, lineHeight: 1.4 },
    button: { textTransform: "none", fontWeight: 600 },
    brand: { fontFamily: fonts.display, fontSize: 22, fontWeight: 600, lineHeight: 1 },
    eyebrow: {
      fontSize: 12,
      fontWeight: 700,
      lineHeight: 1.4,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
    },
    lead: { fontSize: 20, fontWeight: 400, lineHeight: 1.5 },
    articleBody: { fontSize: 18, fontWeight: 400, lineHeight: 1.75 },
  },
  components: {
    MuiTypography: {
      defaultProps: {
        variantMapping: { brand: "span", eyebrow: "span", lead: "p", articleBody: "div" },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, paddingInline: 20 } },
    },
    MuiFormControl: { defaultProps: { fullWidth: true } },
    MuiOutlinedInput: { defaultProps: { fullWidth: true } },
    MuiPaper: { defaultProps: { elevation: 0 } },
  },
});

export const theme = createTheme(base, {
  typography: {
    h2: { fontSize: 36, [base.breakpoints.up("sm")]: { fontSize: 52 } },
  },
});
