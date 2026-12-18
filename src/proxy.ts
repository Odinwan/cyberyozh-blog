import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_HEADER } from "@/core/i18n/localeConfig";
import { resolveRoute } from "@/site/routes";

export function proxy(request: NextRequest) {
  const decision = resolveRoute(request.nextUrl.pathname);

  if (decision.kind === "redirect") {
    // Not nextUrl.clone(): it remembers a trailing slash and would add it back.
    const url = new URL(`${decision.to}${request.nextUrl.search}`, request.url);
    return NextResponse.redirect(url, 308);
  }

  // The global 404 renders outside [locale] and takes the language from this header.
  const headers = new Headers(request.headers);
  headers.set(LOCALE_HEADER, decision.locale);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  // Every page path; not Next internals and not files (robots.txt, sitemap.xml, icons).
  matcher: ["/((?!_next/|api/|.*\\.[\\w]+$).*)"],
};
