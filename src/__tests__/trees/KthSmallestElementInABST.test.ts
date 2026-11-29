import { kthSmallest } from '../../../ejercicios/1.3-trees/1.3.27-kth-smallest-element-in-a-bst/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('230. Kth Smallest Element in a BST', () => {
  it('ejemplo 1', () => {
    expect(kthSmallest(arrayToTree([3, 1, 4, null, 2]), 1)).toBe(1);
  });
  it('ejemplo 2', () => {
    expect(kthSmallest(arrayToTree([5, 3, 6, 2, 4, null, null, 1]), 3)).toBe(3);
  });
  it('un nodo', () => {
    expect(kthSmallest(arrayToTree([7]), 1)).toBe(7);
  });
  it('k = n (el mayor)', () => {
    expect(kthSmallest(arrayToTree([5, 3, 6, 2, 4, null, null, 1]), 6)).toBe(6);
  });
});
