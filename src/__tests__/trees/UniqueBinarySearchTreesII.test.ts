import { generateTrees } from '../../../ejercicios/1.3-trees/1.3.14-unique-binary-search-trees-ii/solution';
import { treeToArray } from '../../utils/treeHelpers';

const normalize = (n: number): string[] =>
  generateTrees(n)
    .map((t) => JSON.stringify(treeToArray(t)))
    .sort();

describe('95. Unique Binary Search Trees II', () => {
  it('ejemplo 1', () => {
    const expected = [[1, null, 2, null, 3], [1, null, 3, 2], [2, 1, 3], [3, 1, null, null, 2], [3, 2, null, 1]]
      .map((a) => JSON.stringify(a))
      .sort();
    expect(normalize(3)).toEqual(expected);
  });
  it('ejemplo 2', () => {
    expect(normalize(1)).toEqual([JSON.stringify([1])]);
  });
  it('n = 2', () => {
    expect(normalize(2)).toEqual([JSON.stringify([1, null, 2]), JSON.stringify([2, 1])].sort());
  });
  it('n = 4 genera 14 árboles distintos', () => {
    const r = normalize(4);
    expect(r).toHaveLength(14);
    expect(new Set(r).size).toBe(14);
  });
});
