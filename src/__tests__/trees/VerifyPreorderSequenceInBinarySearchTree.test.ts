import { verifyPreorder } from '../../solutions/trees/VerifyPreorderSequenceInBinarySearchTree';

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
