import { closestValue } from '../../../ejercicios/1.3-trees/1.3.6-closest-bst-value/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('270. Closest Binary Search Tree Value', () => {
  it('ejemplo 1', () => {
    expect(closestValue(arrayToTree([4, 2, 5, 1, 3]), 3.714286)).toBe(4);
  });
  it('ejemplo 2', () => {
    expect(closestValue(arrayToTree([1]), 4.428571)).toBe(1);
  });
  it('empate devuelve el menor', () => {
    expect(closestValue(arrayToTree([4, 2, 5, 1, 3]), 3.5)).toBe(3);
  });
  it('target exacto', () => {
    expect(closestValue(arrayToTree([4, 2, 5, 1, 3]), 5)).toBe(5);
  });
  it('target negativo', () => {
    expect(closestValue(arrayToTree([4, 2, 5, 1, 3]), -10)).toBe(1);
  });
});
