import { createLocaleInstance, i18n } from "./instance";

describe("createLocaleInstance", () => {
  it("is ready on creation, with no async step before the first render", () => {
    expect(createLocaleInstance("ru").t("site.home")).toBe("Главная Postfeed");
  });

  it("keeps each clone on its own locale", () => {
    const ru = createLocaleInstance("ru");
    const en = createLocaleInstance("en");
    expect(ru.t("posts:feed.showMore")).toBe("Показать ещё");
    expect(en.t("posts:feed.showMore")).toBe("Show more");
    expect(i18n.language).toBe("en");
  });

  it("uses Russian plural forms", () => {
    const t = createLocaleInstance("ru").getFixedT("ru", "comments");
    expect([1, 3, 5, 21].map((count) => t("list.count", { count }))).toEqual([
      "1 комментарий",
      "3 комментария",
      "5 комментариев",
      "21 комментарий",
    ]);
  });
});
