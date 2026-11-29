import { recoverTree } from '../../../ejercicios/1.3-trees/1.3.24-recover-binary-search-tree/solution';
import { arrayToTree, treeToArray } from '../../utils/treeHelpers';

const run = (arr: Array<number | null>): Array<number | null> => {
  const root = arrayToTree(arr);
  recoverTree(root);
  return treeToArray(root);
};

describe('99. Recover Binary Search Tree', () => {
  it('ejemplo 1', () => {
    expect(run([1, 3, null, null, 2])).toEqual([3, 1, null, null, 2]);
  });
  it('ejemplo 2', () => {
    expect(run([3, 1, 4, null, null, 2])).toEqual([2, 1, 4, null, null, 3]);
  });
  it('dos nodos intercambiados', () => {
    expect(run([1, 2])).toEqual([2, 1]);
  });
  it('nodos adyacentes en inorden', () => {
    expect(run([2, 3, 1])).toEqual([2, 1, 3]);
  });
});
