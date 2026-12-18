import { findNeighbours } from "./neighbours";

describe("findNeighbours", () => {
  const ids = [1, 2, 3];

  it.each([
    [1, { prevId: null, nextId: 2 }],
    [2, { prevId: 1, nextId: 3 }],
    [3, { prevId: 2, nextId: null }],
    [9, { prevId: null, nextId: null }],
  ])("post %i", (id, expected) => {
    expect(findNeighbours(ids, id)).toEqual(expected);
  });
});
