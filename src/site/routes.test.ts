import { getPathMatch } from "next/dist/shared/lib/router/utils/path-match";
import { publicRewrites, resolveRoute, routes, toPublicPath } from "./routes";

// Matches the way Next matches config rewrites, case-sensitive as next.config.ts sets it.
function rewrite(path: string): string | null {
  for (const { source, destination } of publicRewrites()) {
    const match = getPathMatch(source, {
      strict: true,
      removeUnnamedParams: true,
      sensitive: true,
    });
    const params = match(path);
    if (params) return destination.replace(/:(\w+)/g, (_, name: string) => String(params[name]));
  }
  return null;
}

describe("routes", () => {
  it("builds the public URLs from the task", () => {
    expect(routes.home()).toBe("/");
    expect(routes.post(7)).toBe("/post-7");
    expect(routes.postComments(7)).toBe("/post-7-comments");
  });
});

describe("public URLs", () => {
  it.each([
    ["/", "/en", "en"],
    ["/post-1", "/en/posts/1", "en"],
    ["/post-100", "/en/posts/100", "en"],
    ["/post-42-comments", "/en/posts/42/comments", "en"],
    ["/ru", "/ru", "ru"],
    ["/ru/post-1", "/ru/posts/1", "ru"],
    ["/ru/post-1-comments", "/ru/posts/1/comments", "ru"],
  ])("%s is served by %s", (from, to, locale) => {
    expect(resolveRoute(from)).toEqual({ kind: "pass", locale });
    expect(rewrite(from) ?? from).toBe(to);
  });

  it.each(["/post-99999999999999999999", "/post-0", "/post-00"])(
    "hands %s to the page, which answers 404 without a redirect first",
    (path) => {
      expect(resolveRoute(path)).toEqual({ kind: "pass", locale: "en" });
      expect(rewrite(path)).toBe(`/en/posts/${path.slice("/post-".length)}`);
    },
  );
});

describe("resolveRoute", () => {
  it.each([
    ["/posts/1", "/post-1", "en"],
    ["/posts/5/comments", "/post-5-comments", "en"],
    ["/en/posts/1", "/post-1", "en"],
    ["/ru/posts/1/", "/ru/post-1", "ru"],
    ["/post-007", "/post-7", "en"],
    ["/post-3/", "/post-3", "en"],
    ["/post-09-comments", "/post-9-comments", "en"],
    ["/ru/post-007", "/ru/post-7", "ru"],
    ["/en", "/", "en"],
    ["/en/post-1", "/post-1", "en"],
    ["/en/post-01-comments", "/post-1-comments", "en"],
    ["/en/", "/", "en"],
    ["/ru/", "/ru", "ru"],
    ["/posts/1/comments/", "/post-1-comments", "en"],
    ["/post-1//", "/post-1", "en"],
    ["/about/", "/about", "en"],
    ["/ru/about/", "/ru/about", "ru"],
    ["/ru//posts//1", "/ru/post-1", "ru"],
    ["//evil.com/", "/evil.com", "en"],
  ])("redirects %s to %s", (from, to, locale) => {
    expect(resolveRoute(from)).toEqual({ kind: "redirect", to, locale });
  });

  it.each([
    ["/post-", "en"],
    ["/post-abc", "en"],
    ["/post-1-comment", "en"],
    ["/post-1-comments-extra", "en"],
    ["/posts", "en"],
    ["/post-1/comments", "en"],
    ["/about", "en"],
    ["/de/post-1", "en"],
    ["/ru/about", "ru"],
    ["/POST-1", "en"],
    ["/RU/post-1", "en"],
    ["/posts/0", "en"],
  ])("leaves %s alone", (path, locale) => {
    expect(resolveRoute(path)).toEqual({ kind: "pass", locale });
    expect(rewrite(path)).toBeNull();
  });
});

describe("toPublicPath", () => {
  it.each([
    [[], "/"],
    [["posts", "3"], "/post-3"],
    [["posts", "3", "comments"], "/post-3-comments"],
    [["unknown"], "/"],
  ])("%j → %s", (segments, expected) => {
    expect(toPublicPath(segments)).toBe(expected);
  });
});
