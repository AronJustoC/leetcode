import { levelOrder } from '../../../ejercicios/1.3-trees/1.3.17-binary-tree-level-order-traversal/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('102. Binary Tree Level Order Traversal', () => {
  it('ejemplo 1', () => {
    expect(levelOrder(arrayToTree([3, 9, 20, null, null, 15, 7]))).toEqual([[3], [9, 20], [15, 7]]);
  });
  it('ejemplo 2', () => {
    expect(levelOrder(arrayToTree([1]))).toEqual([[1]]);
  });
  it('ejemplo 3: vacío', () => {
    expect(levelOrder(arrayToTree([]))).toEqual([]);
  });
  it('cadena', () => {
    expect(levelOrder(arrayToTree([1, 2, null, 3]))).toEqual([[1], [2], [3]]);
  });
  it('árbol completo', () => {
    expect(levelOrder(arrayToTree([1, 2, 3, 4, 5, 6, 7]))).toEqual([[1], [2, 3], [4, 5, 6, 7]]);
  });
});
