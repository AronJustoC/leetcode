import { upsideDownBinaryTree } from '../../../ejercicios/1.3-trees/1.3.36-binary-tree-upside-down/solution';
import { arrayToTree, treeToArray } from '../../utils/treeHelpers';

const run = (arr: Array<number | null>): Array<number | null> => treeToArray(upsideDownBinaryTree(arrayToTree(arr)));

describe('156. Binary Tree Upside Down', () => {
  it('ejemplo 1', () => {
    expect(run([1, 2, 3, 4, 5])).toEqual([4, 5, 2, null, null, 3, 1]);
  });
  it('ejemplo 2: vacío', () => {
    expect(run([])).toEqual([]);
  });
  it('ejemplo 3', () => {
    expect(run([1])).toEqual([1]);
  });
  it('solo hijo izquierdo', () => {
    expect(run([1, 2])).toEqual([2, null, 1]);
  });
  it('tres nodos', () => {
    expect(run([1, 2, 3])).toEqual([2, 3, 1]);
  });
});
