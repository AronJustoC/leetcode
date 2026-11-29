import { pathSum } from '../../../ejercicios/1.3-trees/1.3.25-path-sum-ii/solution';
import { arrayToTree } from '../../utils/treeHelpers';

const norm = (paths: number[][]): string[] => paths.map((p) => p.join(',')).sort();

describe('113. Path Sum II', () => {
  it('ejemplo 1', () => {
    expect(norm(pathSum(arrayToTree([5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1]), 22))).toEqual(
      norm([[5, 4, 11, 2], [5, 8, 4, 5]]),
    );
  });
  it('ejemplo 2', () => {
    expect(pathSum(arrayToTree([1, 2, 3]), 5)).toEqual([]);
  });
  it('ejemplo 3', () => {
    expect(pathSum(arrayToTree([1, 2]), 0)).toEqual([]);
  });
  it('vacío', () => {
    expect(pathSum(arrayToTree([]), 0)).toEqual([]);
  });
  it('negativos y ceros', () => {
    expect(norm(pathSum(arrayToTree([0, 1, 1]), 1))).toEqual(norm([[0, 1], [0, 1]]));
  });
});
