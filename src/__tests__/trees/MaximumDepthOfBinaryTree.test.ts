import { maxDepth } from '../../../ejercicios/1.3-trees/1.3.8-maximum-depth-of-binary-tree/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('104. Maximum Depth of Binary Tree', () => {
  it('ejemplo 1', () => {
    expect(maxDepth(arrayToTree([3, 9, 20, null, null, 15, 7]))).toBe(3);
  });
  it('ejemplo 2', () => {
    expect(maxDepth(arrayToTree([1, null, 2]))).toBe(2);
  });
  it('vacío', () => {
    expect(maxDepth(arrayToTree([]))).toBe(0);
  });
  it('un nodo', () => {
    expect(maxDepth(arrayToTree([0]))).toBe(1);
  });
  it('cadena izquierda', () => {
    expect(maxDepth(arrayToTree([1, 2, null, 3, null, 4]))).toBe(4);
  });
});
