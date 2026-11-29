import { zigzagLevelOrder } from '../../../ejercicios/1.3-trees/1.3.31-binary-tree-zigzag-level-order-traversal/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('103. Binary Tree Zigzag Level Order Traversal', () => {
  it('ejemplo 1', () => {
    expect(zigzagLevelOrder(arrayToTree([3, 9, 20, null, null, 15, 7]))).toEqual([[3], [20, 9], [15, 7]]);
  });
  it('ejemplo 2', () => {
    expect(zigzagLevelOrder(arrayToTree([1]))).toEqual([[1]]);
  });
  it('ejemplo 3: vacío', () => {
    expect(zigzagLevelOrder(arrayToTree([]))).toEqual([]);
  });
  it('cuatro niveles', () => {
    expect(zigzagLevelOrder(arrayToTree([1, 2, 3, 4, 5, 6, 7, 8, 9]))).toEqual([[1], [3, 2], [4, 5, 6, 7], [9, 8]]);
  });
});
