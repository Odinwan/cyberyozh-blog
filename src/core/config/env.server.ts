import "server-only";
import { parseServerEnv } from "./env";

export const serverEnv = parseServerEnv({
  SITE_URL: process.env.SITE_URL,
  STATIC_EXPORT: process.env.STATIC_EXPORT,
});
