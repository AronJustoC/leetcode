import { binaryTreePaths } from '../../../ejercicios/1.3-trees/1.3.23-binary-tree-paths/solution';
import { arrayToTree } from '../../utils/treeHelpers';

const run = (arr: Array<number | null>): string[] => binaryTreePaths(arrayToTree(arr)).sort();

describe('257. Binary Tree Paths', () => {
  it('ejemplo 1', () => {
    expect(run([1, 2, 3, null, 5])).toEqual(['1->2->5', '1->3'].sort());
  });
  it('ejemplo 2', () => {
    expect(run([1])).toEqual(['1']);
  });
  it('valores negativos', () => {
    expect(run([-1, -2])).toEqual(['-1->-2']);
  });
  it('árbol completo', () => {
    expect(run([1, 2, 3, 4, 5, 6, 7])).toEqual(['1->2->4', '1->2->5', '1->3->6', '1->3->7']);
  });
});
