import "server-only";
import { serverEnv } from "./env.server";

export const site = {
  url: serverEnv.SITE_URL,
};
