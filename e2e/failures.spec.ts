import { expect, test, type Page } from "@playwright/test";
import { API_ORIGIN } from "./servers";

const isApi = (url: URL) => url.href.startsWith(API_ORIGIN);

async function fillComment(page: Page, body: string, name = "Vlad", email = "vlad@example.com") {
  await page.getByLabel("Name").fill(name);
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Comment", { exact: true }).fill(body);
}

test.describe("routing edge cases", () => {
  test("a trailing slash costs one redirect, a zero id is a 404 straight away", async ({
    request,
  }) => {
    for (const [from, to] of [
      ["/posts/1/comments/", "/post-1-comments"],
      ["/ru/posts/1/", "/ru/post-1"],
      ["/en/", "/"],
    ]) {
      const response = await request.get(from, { maxRedirects: 0 });
      expect(response.status(), from).toBe(308);
      expect(response.headers().location, from).toBe(to);
    }
    for (const path of ["/post-0", "/post-00", "/posts/0"]) {
      expect((await request.get(path, { maxRedirects: 0 })).status(), path).toBe(404);
    }
  });
});

test.describe("API failures", () => {
  test("Show more reports a failed request and loads on retry", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.route(
      (url) => isApi(url) && url.searchParams.get("_start") === "12",
      (route) => route.fulfill({ status: 500 }),
    );

    await page.getByRole("button", { name: "Show more" }).click();
    await expect(page.getByText("The server is not answering right now.")).toBeVisible();

    await page.unrouteAll();
    await page.getByRole("button", { name: "Show more" }).click();
    await expect(page.getByRole("main").getByRole("listitem")).toHaveCount(24);
    await expect(page.getByText("The server is not answering right now.")).toBeHidden();
  });

  test("a failed comment gives its text back", async ({ page }) => {
    await page.goto("/post-6-comments");
    await page.route(
      (url) => isApi(url) && url.pathname.endsWith("/comments"),
      (route) =>
        route.request().method() === "POST" ? route.fulfill({ status: 500 }) : route.continue(),
    );

    await fillComment(page, "This one fails.");
    await page.getByRole("button", { name: "Post comment" }).click();

    await expect(page.getByText("The comment was not posted")).toBeVisible();
    await expect(page.getByLabel("Comment", { exact: true })).toHaveValue("This one fails.");
    await expect(page.getByRole("heading", { name: "5 comments" })).toBeVisible();
  });

  test("offline, Show more and posting fail with a message instead of waiting", async ({
    page,
    context,
  }) => {
    await page.goto("/post-7-comments");
    await page.waitForLoadState("networkidle");
    await context.setOffline(true);

    await fillComment(page, "Sent offline.");
    await page.getByRole("button", { name: "Post comment" }).click();
    await expect(page.getByText("Could not reach the server.")).toBeVisible();
    await expect(page.getByLabel("Comment", { exact: true })).toHaveValue("Sent offline.");
    await expect(page.getByText("Sending…")).toBeHidden();

    await context.setOffline(false);
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await context.setOffline(true);
    await page.getByRole("button", { name: "Show more" }).click();
    await expect(page.getByText("Could not reach the server.")).toBeVisible();
  });
});

test.describe("bad input", () => {
  test("a double click posts the comment once and shows no errors", async ({ page }) => {
    await page.goto("/post-8-comments");
    await page.waitForLoadState("networkidle");

    await fillComment(page, "Clicked twice.");
    await page.getByRole("button", { name: "Post comment" }).dblclick();

    await expect(page.getByRole("heading", { name: "6 comments" })).toBeVisible();
    await expect(page.getByText("Clicked twice.")).toHaveCount(1);
    await expect(page.getByText("At least")).toHaveCount(0);
  });

  test("markup in a comment is shown as text", async ({ page }) => {
    await page.goto("/post-9-comments");
    const markup = `<img src="x" onerror="window.__xss = true">`;

    await fillComment(page, markup);
    await page.getByRole("button", { name: "Post comment" }).click();

    await expect(page.getByText(markup)).toBeVisible();
    expect(await page.evaluate(() => "__xss" in window)).toBe(false);
  });

  test("a long unbroken comment wraps on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/post-10-comments");

    await fillComment(page, "x".repeat(1000), "N".repeat(80), `${"e".repeat(60)}@example.com`);
    await page.getByRole("button", { name: "Post comment" }).click();
    await expect(page.getByRole("heading", { name: "6 comments" })).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });

  test("broken saved comments do not break the pages", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("postfeed:comments:11", "not json{"));

    await page.goto("/post-11-comments");
    await expect(page.getByRole("heading", { name: "5 comments" })).toBeVisible();
    await page.goto("/post-11");
    await expect(page.getByRole("link", { name: /Comments \(5\)/ })).toBeVisible();
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the pages render and the comment form keeps the email out of the URL", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("main").getByRole("listitem")).toHaveCount(12);

    await page.goto("/post-12-comments");
    await expect(page.getByRole("heading", { name: "5 comments" })).toBeVisible();

    await fillComment(page, "No script here.", "Vlad", "secret@example.com");
    await page.getByRole("button", { name: "Post comment" }).click();
    await page.waitForLoadState();

    await expect(page).toHaveURL("/post-12-comments");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Comments");
  });
});
