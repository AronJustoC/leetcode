import { lowestCommonAncestor } from '../../../ejercicios/1.3-trees/1.3.12-lowest-common-ancestor-in-a-binary-tree/solution';
import { arrayToTree, findNode } from '../../utils/treeHelpers';

const run = (arr: Array<number | null>, p: number, q: number): number | undefined => {
  const root = arrayToTree(arr);
  return lowestCommonAncestor(root, findNode(root, p), findNode(root, q))?.val;
};

describe('236. Lowest Common Ancestor of a Binary Tree', () => {
  const tree = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4];
  it('ejemplo 1', () => {
    expect(run(tree, 5, 1)).toBe(3);
  });
  it('ejemplo 2', () => {
    expect(run(tree, 5, 4)).toBe(5);
  });
  it('ejemplo 3', () => {
    expect(run([1, 2], 1, 2)).toBe(1);
  });
  it('hojas en el mismo subárbol', () => {
    expect(run(tree, 7, 4)).toBe(2);
  });
  it('hojas en subárboles distintos', () => {
    expect(run(tree, 6, 8)).toBe(3);
  });
});
