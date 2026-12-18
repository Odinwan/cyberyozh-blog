import { newestApiFirst, orderLocalComments } from "./orderComments";

const base = { name: "n", email: "e@x.io", body: "b" };
const api = (id: number) => ({ ...base, id, postId: 1 });
const own = (localId: string, createdAt: string) => ({ ...api(501), localId, createdAt });
const draft = (localId: string) => ({ ...base, localId, createdAt: "2026-01-01T00:00:09Z" });

describe("newestApiFirst", () => {
  it("orders the API's comments by id, highest first", () => {
    expect(newestApiFirst([api(1), api(3), api(2)]).map((comment) => comment.id)).toEqual([
      3, 2, 1,
    ]);
  });
});

describe("orderLocalComments", () => {
  it("puts sending drafts first, then own comments by time", () => {
    const result = orderLocalComments(
      [own("a", "2026-01-01T00:00:01Z"), own("b", "2026-01-01T00:00:05Z")],
      [draft("c"), draft("d")],
    );
    expect(result.map((entry) => entry.key)).toEqual(["d", "c", "b", "a"]);
  });

  it("does not list a stored comment twice while its request settles", () => {
    const result = orderLocalComments([own("a", "2026-01-01T00:00:01Z")], [draft("a")]);
    expect(result).toHaveLength(1);
    expect(result[0].kind).toBe("own");
  });
});
