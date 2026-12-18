import { act, renderHook } from "@testing-library/react";
import {
  addLocalComment,
  getLocalComments,
  useLocalComments,
  type LocalComment,
} from "./localComments";

const comment = (localId: string): LocalComment => ({
  postId: 1,
  id: 501,
  name: "Vlad",
  email: "vlad@example.com",
  body: "Hello",
  localId,
  createdAt: "2026-12-18T12:00:00.000Z",
});

describe("local comments", () => {
  beforeEach(() => localStorage.clear());

  it("keeps a stable snapshot while storage is unchanged", () => {
    expect(getLocalComments(1)).toBe(getLocalComments(1));
  });

  it("stores comments per post and notifies subscribers", () => {
    const { result } = renderHook(() => useLocalComments(1));
    expect(result.current).toEqual([]);

    act(() => addLocalComment(1, comment("a")));

    expect(result.current.map((c) => c.localId)).toEqual(["a"]);
    expect(getLocalComments(2)).toEqual([]);
  });

  it("ignores corrupted storage", () => {
    localStorage.setItem("postfeed:comments:3", "{not json");
    expect(getLocalComments(3)).toEqual([]);
  });
});
