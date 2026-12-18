import { formatRelativeTime } from "./time";

const now = Date.parse("2026-12-18T12:00:00Z");
const ago = (seconds: number) => new Date(now - seconds * 1000);

describe("formatRelativeTime", () => {
  it.each([
    [5, "now"],
    [120, "2 minutes ago"],
    [3600, "1 hour ago"],
    [26 * 3600, "yesterday"],
    [3 * 7 * 24 * 3600, "3 weeks ago"],
  ])("en: %is ago → %s", (seconds, text) => {
    expect(formatRelativeTime(ago(seconds), now, "en")).toBe(text);
  });

  it.each([
    [5, "сейчас"],
    [120, "2 минуты назад"],
    [26 * 3600, "вчера"],
  ])("ru: %is ago → %s", (seconds, text) => {
    expect(formatRelativeTime(ago(seconds), now, "ru")).toBe(text);
  });

  it("reads an event after a lagging clock's last tick as now", () => {
    expect(formatRelativeTime(ago(-50), now, "en")).toBe("now");
  });
});
