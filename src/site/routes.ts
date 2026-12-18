import {
  addLocalePrefix,
  defaultLocale,
  getLocaleFromPathname,
  stripLocalePrefix,
  supportedLocales,
  type SupportedLocale,
  // Relative, not `@/`: next.config.ts imports this file, and Next's config loader resolves
  // a `@/` alias inside it from the wrong folder.
} from "../core/i18n/localeConfig";
import { parseId } from "../core/utils/text";

/**
 * Public URLs, without the locale prefix. `/post-{id}` cannot be an App Router segment, so
 * pages live under `app/[locale]/posts/[id]`: `publicRewrites` maps the public URLs onto
 * them, `resolveRoute` redirects every other spelling.
 */
export const routes = {
  home: () => "/",
  post: (id: number) => `/post-${id}`,
  postComments: (id: number) => `/post-${id}-comments`,
} as const;

type Page = "home" | "post" | "postComments";

const PUBLIC_PATTERNS: ReadonlyArray<[RegExp, Page]> = [
  [/^\/$/, "home"],
  [/^\/post-(\d+)-comments$/, "postComments"],
  [/^\/post-(\d+)$/, "post"],
];

const INTERNAL_PATTERNS: ReadonlyArray<[RegExp, Page]> = [
  [/^\/posts\/(\d+)\/comments$/, "postComments"],
  [/^\/posts\/(\d+)$/, "post"],
];

function match(path: string, patterns: ReadonlyArray<[RegExp, Page]>) {
  for (const [re, page] of patterns) {
    const m = re.exec(path);
    if (!m) continue;
    if (page === "home") return { page, id: 0 };
    // The page's own rule: an id it answers 404 for (`0`, too many digits) is no redirect.
    const id = parseId(m[1] ?? "");
    return id === null ? null : { page, id };
  }
  return null;
}

const publicPath = (page: Page, id: number) => (page === "home" ? routes.home() : routes[page](id));

type RouteDecision =
  | { kind: "redirect"; to: string; locale: SupportedLocale }
  | { kind: "pass"; locale: SupportedLocale };

/**
 * One hop: a non-canonical or internal URL → 308 to the canonical public one; else pass.
 * Next's own trailing-slash redirect is off (next.config.ts), so the slash goes here too.
 */
export function resolveRoute(pathname: string): RouteDecision {
  // Repeated slashes collapse too: a redirect target starting with `//` would leave the site.
  const path = pathname.replace(/\/{2,}/g, "/").replace(/(.)\/$/, "$1");
  const locale = getLocaleFromPathname(path) ?? defaultLocale;
  const rest = stripLocalePrefix(path);

  const found = match(rest, PUBLIC_PATTERNS) ?? match(rest, INTERNAL_PATTERNS);
  const target = found ? addLocalePrefix(publicPath(found.page, found.id), locale) : path;
  if (target === pathname) return { kind: "pass", locale };
  return { kind: "redirect", to: target, locale };
}

// PUBLIC_PATTERNS in the syntax of next.config.ts; routes.test.ts checks that both agree.
const PUBLIC_REWRITES = [
  { source: "/post-:id(\\d+)-comments", destination: "/posts/:id/comments" },
  { source: "/post-:id(\\d+)", destination: "/posts/:id" },
] as const;

/**
 * Config rewrites, not proxy ones: in the proxy Next normalises a loopback host to
 * `localhost` but compares with the raw bind address, so behind `-H 127.0.0.1` a rewrite
 * looked external and looped through a 308.
 */
export function publicRewrites() {
  return [
    { source: "/", destination: `/${defaultLocale}` },
    ...supportedLocales.flatMap((locale) =>
      PUBLIC_REWRITES.map(({ source, destination }) => ({
        source: addLocalePrefix(source, locale),
        destination: `/${locale}${destination}`,
      })),
    ),
  ];
}

/** For SSR, where usePathname() returns the rewritten path: `["posts", "1"]` → `/post-1`. */
export function toPublicPath(segments: readonly string[]): string {
  const found = match(`/${segments.join("/")}`, INTERNAL_PATTERNS);
  return found ? publicPath(found.page, found.id) : routes.home();
}
