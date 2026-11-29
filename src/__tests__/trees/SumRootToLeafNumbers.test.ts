import { sumNumbers } from '../../../ejercicios/1.3-trees/1.3.30-sum-root-to-leaf-numbers/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('129. Sum Root to Leaf Numbers', () => {
  it('ejemplo 1', () => {
    expect(sumNumbers(arrayToTree([1, 2, 3]))).toBe(25);
  });
  it('ejemplo 2', () => {
    expect(sumNumbers(arrayToTree([4, 9, 0, 5, 1]))).toBe(1026);
  });
  it('un nodo', () => {
    expect(sumNumbers(arrayToTree([7]))).toBe(7);
  });
  it('ceros intermedios', () => {
    expect(sumNumbers(arrayToTree([1, 0, null, 0]))).toBe(100);
  });
});
