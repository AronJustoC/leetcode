import { invertTree } from '../../../ejercicios/1.3-trees/1.3.9-invert-binary-tree/solution';
import { arrayToTree, treeToArray } from '../../utils/treeHelpers';

describe('226. Invert Binary Tree', () => {
  it('ejemplo 1', () => {
    expect(treeToArray(invertTree(arrayToTree([4, 2, 7, 1, 3, 6, 9])))).toEqual([4, 7, 2, 9, 6, 3, 1]);
  });
  it('ejemplo 2', () => {
    expect(treeToArray(invertTree(arrayToTree([2, 1, 3])))).toEqual([2, 3, 1]);
  });
  it('ejemplo 3: vacío', () => {
    expect(invertTree(arrayToTree([]))).toBeNull();
  });
  it('un nodo', () => {
    expect(treeToArray(invertTree(arrayToTree([1])))).toEqual([1]);
  });
  it('solo hijo izquierdo', () => {
    expect(treeToArray(invertTree(arrayToTree([1, 2])))).toEqual([1, null, 2]);
  });
});
