import { maxPathSum } from '../../../ejercicios/1.3-trees/1.3.16-binary-tree-maximum-path-sum/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('124. Binary Tree Maximum Path Sum', () => {
  it('ejemplo 1', () => {
    expect(maxPathSum(arrayToTree([1, 2, 3]))).toBe(6);
  });
  it('ejemplo 2', () => {
    expect(maxPathSum(arrayToTree([-10, 9, 20, null, null, 15, 7]))).toBe(42);
  });
  it('un nodo negativo', () => {
    expect(maxPathSum(arrayToTree([-3]))).toBe(-3);
  });
  it('todos negativos', () => {
    expect(maxPathSum(arrayToTree([-2, -1]))).toBe(-1);
  });
  it('camino que no pasa por la raíz', () => {
    expect(maxPathSum(arrayToTree([-10, 5, -20, 3, 4]))).toBe(12);
  });
});
