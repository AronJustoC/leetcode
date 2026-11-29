import { isValidBST } from '../../../ejercicios/1.3-trees/1.3.18-validate-binary-search-tree/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('98. Validate Binary Search Tree', () => {
  it('ejemplo 1', () => {
    expect(isValidBST(arrayToTree([2, 1, 3]))).toBe(true);
  });
  it('ejemplo 2', () => {
    expect(isValidBST(arrayToTree([5, 1, 4, null, null, 3, 6]))).toBe(false);
  });
  it('duplicados no son válidos', () => {
    expect(isValidBST(arrayToTree([2, 2, 2]))).toBe(false);
  });
  it('violación en nieto', () => {
    expect(isValidBST(arrayToTree([5, 4, 6, null, null, 3, 7]))).toBe(false);
  });
  it('valores extremos de 32 bits', () => {
    expect(isValidBST(arrayToTree([2147483647]))).toBe(true);
    expect(isValidBST(arrayToTree([-2147483648, null, 2147483647]))).toBe(true);
  });
});
