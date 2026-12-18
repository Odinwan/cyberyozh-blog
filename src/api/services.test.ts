import { ApiError } from "@/core/errors/ApiError";
import { commentsApiArea } from "./commentsApiArea";
import { POSTS_PAGE_SIZE, postsApiArea } from "./postsApiArea";

const post = (id: number) => ({ userId: 1, id, title: `t${id}`, body: "b" });

function respond(body: unknown, init: ResponseInit = {}) {
  return vi.fn().mockResolvedValue(new Response(JSON.stringify(body), init));
}

afterEach(() => vi.unstubAllGlobals());

describe("PostsService", () => {
  it("pages by x-total-count", async () => {
    const posts = Array.from({ length: POSTS_PAGE_SIZE }, (_, i) => post(i + 13));
    const fetch = respond(posts, { headers: { "x-total-count": "30" } });
    vi.stubGlobal("fetch", fetch);

    const page = await postsApiArea().getPostsPage(12);

    expect(fetch.mock.calls[0][0]).toMatch(/\/posts\?_start=12&_limit=12$/);
    expect(page).toMatchObject({ total: 30, nextOffset: 24 });
  });

  it("ends on the last page", async () => {
    vi.stubGlobal("fetch", respond([post(25)], { headers: { "x-total-count": "25" } }));
    expect((await postsApiArea().getPostsPage(24)).nextOffset).toBeNull();
  });

  it("passes the server cache options to fetch", async () => {
    const fetch = respond(post(1));
    vi.stubGlobal("fetch", fetch);

    await postsApiArea({ next: { revalidate: 60, tags: ["posts"] } }).getPost(1);

    expect(fetch.mock.calls[0][1].next).toEqual({ revalidate: 60, tags: ["posts"] });
  });

  it.each([
    [404, "NOT_FOUND"],
    [503, "SERVER_ERROR"],
    [400, "REQUEST_FAILED"],
  ])("maps HTTP %i to %s", async (status, code) => {
    vi.stubGlobal("fetch", respond({}, { status }));
    await expect(postsApiArea().getPost(1)).rejects.toMatchObject({ code, httpCode: status });
  });

  it("maps a network failure to NETWORK_ERROR", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    await expect(postsApiArea().getPost(1)).rejects.toMatchObject({ code: "NETWORK_ERROR" });
  });

  it("gives up on an API that does not answer", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => new Promise(() => {})),
    );
    await expect(postsApiArea({ timeoutMs: 20 }).getPost(1)).rejects.toMatchObject({
      code: "TIMEOUT",
    });
  });

  it("rejects a payload of the wrong shape", async () => {
    vi.stubGlobal("fetch", respond({ id: "one" }));
    const failure = await postsApiArea()
      .getPost(1)
      .catch((error: unknown) => error);
    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({ code: "INVALID_RESPONSE" });
  });

  it("lets an abort through as an AbortError", async () => {
    const controller = new AbortController();
    controller.abort();
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new DOMException("aborted", "AbortError")));
    await expect(postsApiArea().getPost(1, controller.signal)).rejects.toMatchObject({
      name: "AbortError",
    });
  });
});

describe("CommentsService", () => {
  it("accepts the POST echo, where postId comes back as a string", async () => {
    const payload = { name: "Vlad", email: "v@example.com", body: "hi there" };
    const fetch = respond({ ...payload, postId: "1", id: 501 }, { status: 201 });
    vi.stubGlobal("fetch", fetch);

    const saved = await commentsApiArea().createComment(1, payload);

    expect(saved.postId).toBe(1);
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ ...payload, postId: 1 });
  });
});
