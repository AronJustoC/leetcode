import { inorderTraversal } from '../../../ejercicios/1.3-trees/1.3.3-inorder-traversal/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('94. Binary Tree Inorder Traversal', () => {
  it('ejemplo 1', () => {
    expect(inorderTraversal(arrayToTree([1, null, 2, 3]))).toEqual([1, 3, 2]);
  });
  it('ejemplo 2', () => {
    expect(inorderTraversal(arrayToTree([1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9]))).toEqual([4, 2, 6, 5, 7, 1, 3, 9, 8]);
  });
  it('ejemplo 3: vacío', () => {
    expect(inorderTraversal(arrayToTree([]))).toEqual([]);
  });
  it('ejemplo 4: un nodo', () => {
    expect(inorderTraversal(arrayToTree([1]))).toEqual([1]);
  });
  it('solo hijos izquierdos', () => {
    expect(inorderTraversal(arrayToTree([3, 2, null, 1]))).toEqual([1, 2, 3]);
  });
});
