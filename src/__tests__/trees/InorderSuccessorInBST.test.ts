import { inorderSuccessor } from '../../../ejercicios/1.3-trees/1.3.33-inorder-successor-in-bst/solution';
import { arrayToTree, findNode } from '../../utils/treeHelpers';

const run = (arr: Array<number | null>, p: number): number | null => {
  const root = arrayToTree(arr);
  const res = inorderSuccessor(root, findNode(root, p));
  return res ? res.val : null;
};

describe('285. Inorder Successor in BST', () => {
  const tree = [5, 3, 6, 2, 4, null, null, 1];
  it('ejemplo 1', () => {
    expect(run([2, 1, 3], 1)).toBe(2);
  });
  it('ejemplo 2', () => {
    expect(run(tree, 6)).toBeNull();
  });
  it('sucesor es un ancestro', () => {
    expect(run(tree, 4)).toBe(5);
  });
  it('sucesor en subárbol derecho', () => {
    expect(run(tree, 3)).toBe(4);
  });
  it('un solo nodo', () => {
    expect(run([1], 1)).toBeNull();
  });
});
