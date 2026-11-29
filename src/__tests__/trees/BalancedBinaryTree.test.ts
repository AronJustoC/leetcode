import { isBalanced } from '../../../ejercicios/1.3-trees/1.3.5-balanced-binary-tree/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('110. Balanced Binary Tree', () => {
  it('ejemplo 1', () => {
    expect(isBalanced(arrayToTree([3, 9, 20, null, null, 15, 7]))).toBe(true);
  });
  it('ejemplo 2', () => {
    expect(isBalanced(arrayToTree([1, 2, 2, 3, 3, null, null, 4, 4]))).toBe(false);
  });
  it('ejemplo 3: vacío', () => {
    expect(isBalanced(arrayToTree([]))).toBe(true);
  });
  it('cadena de tres nodos', () => {
    expect(isBalanced(arrayToTree([1, null, 2, null, 3]))).toBe(false);
  });
  it('desbalance profundo aunque la raíz parezca balanceada', () => {
    expect(isBalanced(arrayToTree([1, 2, 2, 3, null, null, 3, 4, null, null, 4]))).toBe(false);
  });
});
