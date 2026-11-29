import { kSmallestPairs } from '../../../ejercicios/1.9-maths/1.9.24-find-k-pairs-with-smallest-sums/solution';

// Compara por multiconjunto de sumas (el orden entre pares de igual suma puede variar)
const sums = (pairs: number[][]): number[] => pairs.map(([a, b]) => a + b).sort((x, y) => x - y);

describe('373. Find K Pairs with Smallest Sums', () => {
  it('ejemplo 1', () => {
    expect(kSmallestPairs([1, 7, 11], [2, 4, 6], 3)).toEqual([[1, 2], [1, 4], [1, 6]]);
  });
  it('ejemplo 2', () => {
    expect(kSmallestPairs([1, 1, 2], [1, 2, 3], 2)).toEqual([[1, 1], [1, 1]]);
  });
  it('k igual a todos los pares', () => {
    const res = kSmallestPairs([1, 2], [3], 2);
    expect(res.length).toBe(2);
    expect(sums(res)).toEqual([4, 5]);
  });
  it('números negativos', () => {
    const res = kSmallestPairs([-10, -4, 0], [3, 5], 3);
    expect(sums(res)).toEqual([-7, -5, -1]);
  });
});
