import { preorderTraversal } from '../../../ejercicios/1.3-trees/1.3.1-preorder-traversal/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('144. Binary Tree Preorder Traversal', () => {
  it('ejemplo 1', () => {
    expect(preorderTraversal(arrayToTree([1, null, 2, 3]))).toEqual([1, 2, 3]);
  });
  it('ejemplo 2: árbol vacío', () => {
    expect(preorderTraversal(arrayToTree([]))).toEqual([]);
  });
  it('ejemplo 3: un nodo', () => {
    expect(preorderTraversal(arrayToTree([1]))).toEqual([1]);
  });
  it('ejemplo 4', () => {
    expect(preorderTraversal(arrayToTree([1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9]))).toEqual([1, 2, 4, 5, 6, 7, 3, 8, 9]);
  });
  it('solo hijos izquierdos', () => {
    expect(preorderTraversal(arrayToTree([3, 2, null, 1]))).toEqual([3, 2, 1]);
  });
  it('valores negativos', () => {
    expect(preorderTraversal(arrayToTree([-1, -2, -3]))).toEqual([-1, -2, -3]);
  });
});
