import { postorderTraversal } from '../../../ejercicios/1.3-trees/1.3.7-postorder-traversal/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('145. Binary Tree Postorder Traversal', () => {
  it('ejemplo 1', () => {
    expect(postorderTraversal(arrayToTree([1, null, 2, 3]))).toEqual([3, 2, 1]);
  });
  it('ejemplo 2', () => {
    expect(postorderTraversal(arrayToTree([1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9]))).toEqual([4, 6, 7, 5, 2, 9, 8, 3, 1]);
  });
  it('ejemplo 3: vacío', () => {
    expect(postorderTraversal(arrayToTree([]))).toEqual([]);
  });
  it('ejemplo 4: un nodo', () => {
    expect(postorderTraversal(arrayToTree([1]))).toEqual([1]);
  });
  it('árbol completo', () => {
    expect(postorderTraversal(arrayToTree([1, 2, 3]))).toEqual([2, 3, 1]);
  });
});
