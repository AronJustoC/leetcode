import { rob } from '../../../ejercicios/1.3-trees/1.3.32-house-robber-iii/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('337. House Robber III', () => {
  it('ejemplo 1', () => {
    expect(rob(arrayToTree([3, 2, 3, null, 3, null, 1]))).toBe(7);
  });
  it('ejemplo 2', () => {
    expect(rob(arrayToTree([3, 4, 5, 1, 3, null, 1]))).toBe(9);
  });
  it('un nodo', () => {
    expect(rob(arrayToTree([5]))).toBe(5);
  });
  it('saltar dos niveles', () => {
    expect(rob(arrayToTree([4, 1, null, 2, null, 3]))).toBe(7);
  });
});
