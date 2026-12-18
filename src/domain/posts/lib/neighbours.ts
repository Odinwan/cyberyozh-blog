export interface Neighbours {
  prevId: number | null;
  nextId: number | null;
}

export function findNeighbours(ids: readonly number[], id: number): Neighbours {
  const index = ids.indexOf(id);
  if (index === -1) return { prevId: null, nextId: null };
  return {
    prevId: index > 0 ? ids[index - 1] : null,
    nextId: index < ids.length - 1 ? ids[index + 1] : null,
  };
}
