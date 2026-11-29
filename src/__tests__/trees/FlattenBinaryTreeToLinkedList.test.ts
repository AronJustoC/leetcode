import { flatten } from '../../../ejercicios/1.3-trees/1.3.21-flatten-binary-tree-to-linked-list/solution';
import { arrayToTree, treeToArray } from '../../utils/treeHelpers';

const run = (arr: Array<number | null>): Array<number | null> => {
  const root = arrayToTree(arr);
  flatten(root);
  return treeToArray(root);
};

describe('114. Flatten Binary Tree to Linked List', () => {
  it('ejemplo 1', () => {
    expect(run([1, 2, 5, 3, 4, null, 6])).toEqual([1, null, 2, null, 3, null, 4, null, 5, null, 6]);
  });
  it('ejemplo 2: vacío', () => {
    expect(run([])).toEqual([]);
  });
  it('ejemplo 3', () => {
    expect(run([0])).toEqual([0]);
  });
  it('solo hijos izquierdos', () => {
    expect(run([1, 2, null, 3])).toEqual([1, null, 2, null, 3]);
  });
  it('ya aplanado', () => {
    expect(run([1, null, 2, null, 3])).toEqual([1, null, 2, null, 3]);
  });
});
