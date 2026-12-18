import { capitalize, parseId, snippet, toParagraphs } from "./text";

describe("snippet", () => {
  it("returns short text untouched", () => {
    expect(snippet("short text", 100)).toBe("short text");
  });

  it("cuts on a word boundary and adds an ellipsis", () => {
    const result = snippet("alpha beta gamma delta epsilon", 20);
    expect(result).toBe("alpha beta gamma…");
    expect(result.length).toBeLessThanOrEqual(21);
  });

  it("flattens line breaks", () => {
    expect(snippet("one\ntwo\nthree", 100)).toBe("one two three");
  });

  it("drops trailing punctuation before the ellipsis", () => {
    expect(snippet("first part, second part goes on", 12)).toBe("first part…");
  });
});

describe("toParagraphs", () => {
  it("joins single line breaks and splits on blank lines", () => {
    expect(toParagraphs("a\nb\n\nc")).toEqual(["a b", "c"]);
  });
});

describe("capitalize", () => {
  it("uppercases the first letter", () => {
    expect(capitalize("sunt aut")).toBe("Sunt aut");
  });
});

describe("parseId", () => {
  it.each([
    ["1", 1],
    ["100", 100],
  ])("parses %s", (raw, id) => expect(parseId(raw)).toBe(id));

  it.each(["0", "-1", "1.5", "abc", "", "99999999999999999999"])("rejects %s", (raw) =>
    expect(parseId(raw)).toBeNull(),
  );
});
