import { isSameTree } from '../../../ejercicios/1.3-trees/1.3.10-same-tree/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('100. Same Tree', () => {
  it('ejemplo 1', () => {
    expect(isSameTree(arrayToTree([1, 2, 3]), arrayToTree([1, 2, 3]))).toBe(true);
  });
  it('ejemplo 2', () => {
    expect(isSameTree(arrayToTree([1, 2]), arrayToTree([1, null, 2]))).toBe(false);
  });
  it('ejemplo 3', () => {
    expect(isSameTree(arrayToTree([1, 2, 1]), arrayToTree([1, 1, 2]))).toBe(false);
  });
  it('ambos vacíos', () => {
    expect(isSameTree(null, null)).toBe(true);
  });
  it('uno vacío', () => {
    expect(isSameTree(arrayToTree([1]), null)).toBe(false);
  });
});
