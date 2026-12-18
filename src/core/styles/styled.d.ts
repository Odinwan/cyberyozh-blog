import "styled-components";
import type { Theme } from "@mui/material/styles";

declare module "styled-components" {
  export interface DefaultTheme extends Omit<Theme, "breakpoints" | "spacing"> {
    breakpoints: Theme["breakpoints"];
    spacing: Theme["spacing"];
  }
}
