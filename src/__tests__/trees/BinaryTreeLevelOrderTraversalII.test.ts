import { levelOrderBottom } from '../../../ejercicios/1.3-trees/1.3.26-binary-level-order-traversal-ii/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('107. Binary Tree Level Order Traversal II', () => {
  it('ejemplo 1', () => {
    expect(levelOrderBottom(arrayToTree([3, 9, 20, null, null, 15, 7]))).toEqual([[15, 7], [9, 20], [3]]);
  });
  it('ejemplo 2', () => {
    expect(levelOrderBottom(arrayToTree([1]))).toEqual([[1]]);
  });
  it('ejemplo 3: vacío', () => {
    expect(levelOrderBottom(arrayToTree([]))).toEqual([]);
  });
  it('árbol completo', () => {
    expect(levelOrderBottom(arrayToTree([1, 2, 3, 4, 5, 6, 7]))).toEqual([[4, 5, 6, 7], [2, 3], [1]]);
  });
});
