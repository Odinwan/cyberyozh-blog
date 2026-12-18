import { z } from "zod/mini";

// Read at build time (pages are prerendered, NEXT_PUBLIC_* is inlined): in Docker these are
// build args, not runtime env.

const url = (fallback: string) =>
  z.pipe(
    z._default(z.url({ protocol: /^https?$/ }), fallback),
    z.transform((value) => value.replace(/\/+$/, "")),
  );

const publicSchema = z.object({
  NEXT_PUBLIC_API_URL: url("https://jsonplaceholder.typicode.com"),
});

const serverSchema = z.object({
  SITE_URL: url("http://localhost:3000"),
  // Plain files for GitHub Pages: no server, so no proxy redirects and no ISR.
  STATIC_EXPORT: z._default(z.stringbool(), false),
  BASE_PATH: z._default(z.string().check(z.regex(/^(\/[\w.-]+)*$/)), ""),
});

type Source = Record<string, string | undefined>;

function parse<T extends z.ZodMiniType>(schema: T, source: Source): z.infer<T> {
  // Empty strings come from `ARG X` without a value in Docker: treat them as unset.
  const cleaned = Object.fromEntries(Object.entries(source).filter(([, value]) => value !== ""));
  const result = schema.safeParse(cleaned);
  if (!result.success) {
    throw new Error(`Invalid environment variables:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

export const parsePublicEnv = (source: Source) => parse(publicSchema, source);
export const parseServerEnv = (source: Source) => parse(serverSchema, source);

// Each NEXT_PUBLIC_ variable must be referenced literally, or Next cannot inline it.
export const publicEnv = parsePublicEnv({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
});
