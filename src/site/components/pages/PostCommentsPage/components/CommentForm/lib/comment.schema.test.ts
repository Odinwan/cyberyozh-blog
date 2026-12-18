import { commentFormSchema } from "./comment.schema";

describe("commentFormSchema", () => {
  const valid = { name: "Vlad", email: "vlad@example.com", body: "Nice post!" };

  it("accepts a valid comment and trims it", () => {
    expect(commentFormSchema.parse({ ...valid, name: "  Vlad  " }).name).toBe("Vlad");
  });

  it("trims zero-width characters at the edges and keeps them inside", () => {
    const parsed = commentFormSchema.parse({
      ...valid,
      name: "\u200bVlad\u200b",
      body: "Family 👨‍👩‍👧",
    });
    expect(parsed.name).toBe("Vlad");
    expect(parsed.body).toBe("Family 👨‍👩‍👧");
  });

  it.each([
    ["name", { ...valid, name: "V" }, "validation.nameTooShort"],
    ["name", { ...valid, name: "V".repeat(81) }, "validation.nameTooLong"],
    ["name", { ...valid, name: "\u200b\u200b\u200b" }, "validation.nameTooShort"],
    ["email", { ...valid, email: "not-an-email" }, "validation.emailInvalid"],
    ["email", { ...valid, email: `${"a".repeat(250)}@b.co` }, "validation.emailTooLong"],
    ["body", { ...valid, body: "   hi  " }, "validation.bodyTooShort"],
    ["body", { ...valid, body: "\u200b".repeat(6) }, "validation.bodyTooShort"],
  ])("rejects a bad %s with an i18n key", (field, input, key) => {
    const issue = commentFormSchema.safeParse(input).error?.issues[0];
    expect(issue?.path).toEqual([field]);
    expect(issue?.message).toBe(key);
  });
});
