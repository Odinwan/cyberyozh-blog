import { parsePublicEnv, parseServerEnv } from "./env";

describe("env", () => {
  it("falls back to defaults when variables are unset or empty", () => {
    expect(parsePublicEnv({}).NEXT_PUBLIC_API_URL).toBe("https://jsonplaceholder.typicode.com");
    expect(parseServerEnv({ SITE_URL: "" }).SITE_URL).toBe("http://localhost:3000");
  });

  it("drops trailing slashes", () => {
    expect(parseServerEnv({ SITE_URL: "https://example.com/" }).SITE_URL).toBe(
      "https://example.com",
    );
  });

  it("reads the static export switch and its base path", () => {
    expect(parseServerEnv({})).toMatchObject({ STATIC_EXPORT: false, BASE_PATH: "" });
    expect(parseServerEnv({ STATIC_EXPORT: "true", BASE_PATH: "/cyberyozh-blog" })).toMatchObject({
      STATIC_EXPORT: true,
      BASE_PATH: "/cyberyozh-blog",
    });
    expect(() => parseServerEnv({ BASE_PATH: "cyberyozh-blog/" })).toThrow(
      /Invalid environment variables/,
    );
  });

  it.each(["not a url", "ftp://example.com"])("rejects %s", (value) => {
    expect(() => parsePublicEnv({ NEXT_PUBLIC_API_URL: value })).toThrow(
      /Invalid environment variables/,
    );
  });
});
