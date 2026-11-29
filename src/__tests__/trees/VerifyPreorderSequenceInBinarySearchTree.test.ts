import { verifyPreorder } from '../../../ejercicios/1.3-trees/1.3.35-verify-preorder-sequence-in-binary-search-tree/solution';

describe('255. Verify Preorder Sequence in Binary Search Tree', () => {
  it('ejemplo 1', () => {
    expect(verifyPreorder([5, 2, 1, 3, 6])).toBe(true);
  });
  it('ejemplo 2', () => {
    expect(verifyPreorder([5, 2, 6, 1, 3])).toBe(false);
  });
  it('un elemento', () => {
    expect(verifyPreorder([1])).toBe(true);
  });
  it('estrictamente decreciente', () => {
    expect(verifyPreorder([5, 4, 3, 2, 1])).toBe(true);
  });
  it('violación tardía', () => {
    expect(verifyPreorder([4, 2, 3, 1])).toBe(false);
  });
});
