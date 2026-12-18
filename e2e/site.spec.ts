import { expect, test } from "@playwright/test";
import { API_ORIGIN } from "./servers";

test.describe("routing", () => {
  test("serves the task's URLs and redirects the internal ones", async ({ request }) => {
    expect((await request.get("/post-1")).status()).toBe(200);
    expect((await request.get("/post-1-comments")).status()).toBe(200);
    expect((await request.get("/post-999")).status()).toBe(404);

    const internal = await request.get("/posts/1/comments", { maxRedirects: 0 });
    expect(internal.status()).toBe(308);
    expect(internal.headers().location).toBe("/post-1-comments");
  });

  test("serves every page in Russian under /ru and keeps English at the root", async ({
    request,
  }) => {
    for (const path of ["/ru", "/ru/post-1", "/ru/post-1-comments"]) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
    expect((await request.get("/ru/post-999")).status()).toBe(404);
    expect((await request.get("/ru/about")).status()).toBe(404);

    for (const [from, to] of [
      ["/en/post-1", "/post-1"],
      ["/ru/posts/1", "/ru/post-1"],
    ]) {
      const response = await request.get(from, { maxRedirects: 0 });
      expect(response.status(), from).toBe(308);
      expect(response.headers().location, from).toBe(to);
    }
  });
});

test.describe("localization", () => {
  test("the switcher opens the same page in the other language", async ({ page }) => {
    await page.goto("/post-3-comments");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    await page
      .getByRole("navigation", { name: "Language" })
      .getByRole("link", { name: "ru" })
      .click();
    await expect(page).toHaveURL("/ru/post-3-comments");
    await expect(page.locator("html")).toHaveAttribute("lang", "ru");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Комментарии");
    await expect(page.getByRole("heading", { name: "5 комментариев" })).toBeVisible();

    await page.getByRole("link", { name: "← Вернуться к посту" }).click();
    await expect(page).toHaveURL("/ru/post-3");
    await page.keyboard.press("ArrowRight");
    await expect(page).toHaveURL("/ru/post-4");
  });

  test("validation messages and relative time follow the language", async ({ page }) => {
    await page.goto("/ru/post-5-comments");
    await page.getByRole("button", { name: "Отправить" }).click();
    await expect(page.getByText("Не короче 2 символов")).toBeVisible();

    await page.getByLabel("Имя").fill("Влад");
    await page.getByLabel("Email").fill("vlad@example.com");
    await page.getByLabel("Комментарий", { exact: true }).fill("Работает и по-русски.");
    await page.getByRole("button", { name: "Отправить" }).click();

    await expect(page.getByRole("heading", { name: "6 комментариев" })).toBeVisible();
    await expect(page.locator("time").first()).toHaveText("· сейчас");
  });
});

test("pages hydrate cleanly and do not refetch what the server sent", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") problems.push(message.text());
  });
  page.on("pageerror", (error) => problems.push(error.message));

  const apiCalls: string[] = [];
  page.on("request", (request) => {
    if (request.url().startsWith(API_ORIGIN)) apiCalls.push(request.url());
  });

  for (const path of [
    "/",
    "/post-1",
    "/post-1-comments",
    "/ru",
    "/ru/post-1",
    "/ru/post-1-comments",
  ]) {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
  }

  expect(problems).toEqual([]);
  expect(apiCalls).toEqual([]);
});

test("home lists 12 posts and Show More loads 12 more", async ({ page }) => {
  await page.goto("/");
  const cards = page.getByRole("main").getByRole("listitem");
  await expect(cards).toHaveCount(12);

  await page.getByRole("button", { name: "Show more" }).click();
  await expect(cards).toHaveCount(24);
  await expect(page.getByRole("status")).toHaveText("Showing 24 of 100 posts");
  await expect(page.getByRole("link", { name: /Post #13/ })).toBeFocused();
});

test("post → comments → new comment shows up and survives a reload", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Post #1\b/ }).click();
  await expect(page).toHaveURL("/post-1");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Fixture post 1");

  await page.getByRole("link", { name: /Comments \(5\)/ }).click();
  await expect(page).toHaveURL("/post-1-comments");
  await expect(page.getByRole("heading", { name: "5 comments" })).toBeVisible();

  await page.getByRole("button", { name: "Post comment" }).click();
  await expect(page.getByText("At least 2 characters")).toBeVisible();

  await page.getByLabel("Name").fill("Vlad");
  await page.getByLabel("Email").fill("vlad@example.com");
  await page.getByLabel("Comment", { exact: true }).fill("Routing works nicely.");
  await page.getByRole("button", { name: "Post comment" }).click();

  await expect(page.getByRole("heading", { name: "6 comments" })).toBeVisible();
  await expect(page.getByText("Routing works nicely.")).toBeVisible();
  await expect(page.getByLabel("Name")).toHaveValue("");

  const newest = page
    .getByRole("heading", { name: "6 comments" })
    .locator("..")
    .getByRole("listitem")
    .first();
  await expect(newest).toContainText("Routing works nicely.");
  await expect(newest.locator("time")).toHaveText("· now");

  await page.reload();
  await expect(page.getByText("Routing works nicely.")).toBeVisible();

  await page.getByRole("link", { name: "← Back to the post" }).click();
  await expect(page.getByRole("link", { name: /Comments \(6\)/ })).toBeVisible();
});

test("links navigate client-side over the rewrite and Back keeps loaded posts", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => ((window as unknown as { __marker: boolean }).__marker = true));
  const cards = page.getByRole("main").getByRole("listitem");

  await page.getByRole("button", { name: "Show more" }).click();
  await expect(cards).toHaveCount(24);

  await page.getByRole("link", { name: /Post #20\b/ }).click();
  await expect(page).toHaveURL("/post-20");
  await page.getByRole("link", { name: /Comments/ }).click();
  await expect(page).toHaveURL("/post-20-comments");

  expect(await page.evaluate(() => (window as unknown as { __marker?: boolean }).__marker)).toBe(
    true,
  );

  await page.goBack();
  await page.goBack();
  await expect(page).toHaveURL("/");
  await expect(cards).toHaveCount(24);
});

test("arrow keys switch posts on the post page", async ({ page }) => {
  const opened = async (id: number) => {
    await expect(page).toHaveURL(`/post-${id}`);
    await expect(page.getByText(`Post #${id} · Author`)).toBeVisible();
  };

  await page.goto("/post-2");
  // The key handler is attached on hydration; a press before that is lost.
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("ArrowRight");
  await opened(3);
  await page.keyboard.press("ArrowLeft");
  await opened(2);
  await page.keyboard.press("ArrowLeft");
  await opened(1);

  await page.keyboard.press("ArrowLeft");
  await opened(1);
});

test("a second comment can be typed while the first is still sending; newest goes on top", async ({
  page,
}) => {
  await page.goto("/post-4-comments");
  const comments = page
    .getByRole("heading", { name: /comments$/ })
    .locator("..")
    .getByRole("listitem");

  for (const text of ["First one", "Second one"]) {
    await page.getByLabel("Name").fill("Vlad");
    await page.getByLabel("Email").fill("vlad@example.com");
    await page.getByLabel("Comment", { exact: true }).fill(text);
    await page.getByRole("button", { name: "Post comment" }).click();
    await expect(page.getByLabel("Comment", { exact: true })).toHaveValue("");
  }
  await expect(comments.filter({ hasText: "Sending…" })).not.toHaveCount(0);

  await expect(page.getByRole("heading", { name: "7 comments" })).toBeVisible();
  await expect(comments.nth(0)).toContainText("Second one");
  await expect(comments.nth(1)).toContainText("First one");
});
