import { buildTree } from '../../../ejercicios/1.3-trees/1.3.28-construct-binary-tree-from-inorder-and-postorder-traversal/solution';
import { treeToArray } from '../../utils/treeHelpers';

describe('106. Construct Binary Tree from Inorder and Postorder Traversal', () => {
  it('ejemplo 1', () => {
    expect(treeToArray(buildTree([9, 3, 15, 20, 7], [9, 15, 7, 20, 3]))).toEqual([3, 9, 20, null, null, 15, 7]);
  });
  it('ejemplo 2', () => {
    expect(treeToArray(buildTree([-1], [-1]))).toEqual([-1]);
  });
  it('cadena izquierda', () => {
    expect(treeToArray(buildTree([1, 2, 3], [1, 2, 3]))).toEqual([3, 2, null, 1]);
  });
  it('cadena derecha', () => {
    expect(treeToArray(buildTree([1, 2, 3], [3, 2, 1]))).toEqual([1, null, 2, null, 3]);
  });
});
