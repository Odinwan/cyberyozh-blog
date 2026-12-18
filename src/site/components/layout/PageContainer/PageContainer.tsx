import type { ReactNode } from "react";
import { Root } from "./PageContainer.styled";

export interface PageContainerProps {
  children: ReactNode;
  narrow?: boolean;
}

export function PageContainer({ children, narrow }: PageContainerProps) {
  return <Root $narrow={narrow}>{children}</Root>;
}
