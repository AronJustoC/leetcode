import { hasPathSum } from '../../../ejercicios/1.3-trees/1.3.15-path-sum/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('112. Path Sum', () => {
  it('ejemplo 1', () => {
    expect(hasPathSum(arrayToTree([5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1]), 22)).toBe(true);
  });
  it('ejemplo 2', () => {
    expect(hasPathSum(arrayToTree([1, 2, 3]), 5)).toBe(false);
  });
  it('ejemplo 3: vacío', () => {
    expect(hasPathSum(arrayToTree([]), 0)).toBe(false);
  });
  it('el camino debe terminar en hoja', () => {
    expect(hasPathSum(arrayToTree([1, 2]), 1)).toBe(false);
  });
  it('valores negativos', () => {
    expect(hasPathSum(arrayToTree([-2, null, -3]), -5)).toBe(true);
  });
});
