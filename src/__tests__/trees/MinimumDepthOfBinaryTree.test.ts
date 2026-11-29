import { minDepth } from '../../../ejercicios/1.3-trees/1.3.19-minimum-depth-of-binary-tree/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('111. Minimum Depth of Binary Tree', () => {
  it('ejemplo 1', () => {
    expect(minDepth(arrayToTree([3, 9, 20, null, null, 15, 7]))).toBe(2);
  });
  it('ejemplo 2', () => {
    expect(minDepth(arrayToTree([2, null, 3, null, 4, null, 5, null, 6]))).toBe(5);
  });
  it('vacío', () => {
    expect(minDepth(arrayToTree([]))).toBe(0);
  });
  it('un nodo', () => {
    expect(minDepth(arrayToTree([1]))).toBe(1);
  });
  it('raíz con un solo hijo no es hoja', () => {
    expect(minDepth(arrayToTree([1, 2]))).toBe(2);
  });
});
