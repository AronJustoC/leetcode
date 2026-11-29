import { sortedArrayToBST } from '../../../ejercicios/1.3-trees/1.3.20-convert-sorted-array-to-binary-search-tree/solution';
import { TreeNode } from '../../dataStructures/TreeNode';
import { inorderValues } from '../../utils/treeHelpers';

// Varias respuestas son válidas: se verifica inorden == nums y balance de altura.
const balanced = (n: TreeNode | null): number => {
  if (!n) return 0;
  const l = balanced(n.left);
  const r = balanced(n.right);
  if (l < 0 || r < 0 || Math.abs(l - r) > 1) return -1;
  return 1 + Math.max(l, r);
};

const check = (nums: number[]): void => {
  const root = sortedArrayToBST(nums);
  expect(inorderValues(root)).toEqual(nums);
  expect(balanced(root)).toBeGreaterThanOrEqual(0);
};

describe('108. Convert Sorted Array to Binary Search Tree', () => {
  it('ejemplo 1', () => check([-10, -3, 0, 5, 9]));
  it('ejemplo 2', () => check([1, 3]));
  it('un elemento', () => check([7]));
  it('arreglo grande', () => check(Array.from({ length: 100 }, (_, i) => i)));
});
