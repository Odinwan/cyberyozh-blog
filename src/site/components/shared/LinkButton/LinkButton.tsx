"use client";

import Button, { type ButtonProps } from "@mui/material/Button";
import { Link } from "@/core/i18n/navigation";

/** Server Components cannot pass `component={Link}` to a client component; this does it. */
export function LinkButton({ href, ...props }: Omit<ButtonProps, "href"> & { href: string }) {
  return <Button component={Link} href={href} {...props} />;
}
