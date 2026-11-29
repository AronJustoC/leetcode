import { lowestCommonAncestor } from '../../../ejercicios/1.3-trees/1.3.11-lowest-common-ancestor-of-a-binary-search-tree/solution';
import { arrayToTree, findNode } from '../../utils/treeHelpers';

const run = (arr: Array<number | null>, p: number, q: number): number | undefined => {
  const root = arrayToTree(arr);
  return lowestCommonAncestor(root, findNode(root, p), findNode(root, q))?.val;
};

describe('235. Lowest Common Ancestor of a Binary Search Tree', () => {
  const tree = [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5];
  it('ejemplo 1', () => {
    expect(run(tree, 2, 8)).toBe(6);
  });
  it('ejemplo 2', () => {
    expect(run(tree, 2, 4)).toBe(2);
  });
  it('ejemplo 3', () => {
    expect(run([2, 1], 2, 1)).toBe(2);
  });
  it('nodos profundos en el mismo subárbol', () => {
    expect(run(tree, 3, 5)).toBe(4);
  });
  it('nodos en extremos', () => {
    expect(run(tree, 0, 9)).toBe(6);
  });
});
