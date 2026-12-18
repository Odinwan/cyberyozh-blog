import { supportedLocales } from "./localeConfig";
import { resources } from "./resources";

// Plural suffixes fold into the base key: ru has one/few/many/other, en one/other.

const PLURAL_SUFFIX = /_(zero|one|two|few|many|other)$/;

function flatten(tree: object, prefix = ""): Map<string, string> {
  const out = new Map<string, string>();
  for (const [key, value] of Object.entries(tree)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") out.set(path, value);
    else for (const [k, v] of flatten(value as object, path)) out.set(k, v);
  }
  return out;
}

function shape(tree: object): Map<string, string> {
  const out = new Map<string, string>();
  for (const [key, value] of flatten(tree)) {
    const placeholders = [...value.matchAll(/{{\s*(\w+)\s*}}/g)].map((m) => m[1]).sort();
    out.set(key.replace(PLURAL_SUFFIX, ""), [...new Set(placeholders)].join(","));
  }
  return out;
}

describe("locales", () => {
  const reference = shape(resources.en);

  it.each(supportedLocales.filter((locale) => locale !== "en"))(
    "%s has the same keys and placeholders as en",
    (locale) => {
      expect(Object.fromEntries(shape(resources[locale]))).toEqual(Object.fromEntries(reference));
    },
  );

  it.each(supportedLocales)("%s has every plural form its language needs", (locale) => {
    const needed = new Intl.PluralRules(locale).resolvedOptions().pluralCategories;
    for (const [key] of flatten(resources[locale])) {
      if (!key.endsWith("_other")) continue;
      const base = key.slice(0, -"_other".length);
      for (const category of needed) {
        expect(flatten(resources[locale]).has(`${base}_${category}`), `${key} ${category}`).toBe(
          true,
        );
      }
    }
  });
});
