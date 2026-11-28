import { isSymmetric } from '../../solutions/trees/SymmetricTree';
import { arrayToTree } from '../../utils/treeHelpers';

describe('101. Symmetric Tree', () => {
  it('ejemplo 1', () => {
    expect(isSymmetric(arrayToTree([1, 2, 2, 3, 4, 4, 3]))).toBe(true);
  });
  it('ejemplo 2', () => {
    expect(isSymmetric(arrayToTree([1, 2, 2, null, 3, null, 3]))).toBe(false);
  });
  it('un solo nodo', () => {
    expect(isSymmetric(arrayToTree([1]))).toBe(true);
  });
  it('misma estructura, valores distintos', () => {
    expect(isSymmetric(arrayToTree([1, 2, 3]))).toBe(false);
  });
  it('solo un hijo', () => {
    expect(isSymmetric(arrayToTree([1, 2]))).toBe(false);
  });
});
