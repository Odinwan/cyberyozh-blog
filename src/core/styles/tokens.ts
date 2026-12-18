// The only place with raw colour values; the theme and globals.css are built from here.

export const colors = {
  primary: "#4f46e5",
  primaryDark: "#3730a3",
  primaryLight: "#818cf8",
  onPrimary: "#ffffff",
  secondary: "#0f766e",
  background: "#f6f7fb",
  surface: "#ffffff",
  textPrimary: "#14161f",
  textSecondary: "#5b6072",
  divider: "rgba(20, 22, 31, 0.08)",
} as const;

export const avatarTones = [
  "#4f46e5",
  "#0f766e",
  "#b45309",
  "#be123c",
  "#7c3aed",
  "#0369a1",
] as const;

export const fonts = {
  sans: "var(--font-sans), system-ui, sans-serif",
  display: "var(--font-display), Georgia, serif",
} as const;
