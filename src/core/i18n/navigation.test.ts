import { localizeHref } from "./navigation";

describe("localizeHref", () => {
  it.each([
    ["/post-1", "en", "/post-1"],
    ["/post-1", "ru", "/ru/post-1"],
    ["/", "ru", "/ru"],
    ["/post-1?x=1#c", "ru", "/ru/post-1?x=1#c"],
    ["/ru/post-1", "ru", "/ru/post-1"],
    ["https://example.com/", "ru", "https://example.com/"],
    ["//cdn.example.com/a", "ru", "//cdn.example.com/a"],
    ["#top", "ru", "#top"],
  ] as const)("%s in %s → %s", (href, locale, expected) => {
    expect(localizeHref(href, locale)).toBe(expected);
  });
});
