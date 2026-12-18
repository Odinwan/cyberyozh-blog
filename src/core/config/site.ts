import "server-only";
import { serverEnv } from "./env.server";

export const site = {
  url: serverEnv.SITE_URL,
  staticExport: serverEnv.STATIC_EXPORT,
};

// Not new URL(path, site.url): on GitHub Pages the site lives under /cyberyozh-blog,
// and an absolute path would drop that part.
export const absoluteUrl = (path: string) => `${site.url}${path}`;
