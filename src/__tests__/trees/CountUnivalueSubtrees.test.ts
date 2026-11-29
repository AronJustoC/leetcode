import { countUnivalSubtrees } from '../../../ejercicios/1.3-trees/1.3.37-count-univalue-subtrees/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('250. Count Univalue Subtrees', () => {
  it('ejemplo 1', () => {
    expect(countUnivalSubtrees(arrayToTree([5, 1, 5, 5, 5, null, 5]))).toBe(4);
  });
  it('ejemplo 2: vacío', () => {
    expect(countUnivalSubtrees(arrayToTree([]))).toBe(0);
  });
  it('ejemplo 3', () => {
    expect(countUnivalSubtrees(arrayToTree([5, 5, 5, 5, 5, null, 5]))).toBe(6);
  });
  it('un nodo', () => {
    expect(countUnivalSubtrees(arrayToTree([1]))).toBe(1);
  });
  it('raíz distinta a hijos iguales', () => {
    expect(countUnivalSubtrees(arrayToTree([1, 2, 2]))).toBe(2);
  });
});
