import { numTrees } from '../../solutions/trees/UniqueBinarySearchTrees';

describe('96. Unique Binary Search Trees', () => {
  it('ejemplo 1', () => {
    expect(numTrees(3)).toBe(5);
  });
  it('ejemplo 2', () => {
    expect(numTrees(1)).toBe(1);
  });
  it('n = 2', () => {
    expect(numTrees(2)).toBe(2);
  });
  it('n = 4', () => {
    expect(numTrees(4)).toBe(14);
  });
  it('n = 19 (máximo)', () => {
    expect(numTrees(19)).toBe(1767263190);
  });
});
