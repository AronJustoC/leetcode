import { longestConsecutive } from '../../../ejercicios/1.3-trees/1.3.34-binary-tree-longest-consecutive-sequence/solution';
import { arrayToTree } from '../../utils/treeHelpers';

describe('298. Binary Tree Longest Consecutive Sequence', () => {
  it('ejemplo 1', () => {
    expect(longestConsecutive(arrayToTree([1, null, 3, 2, 4, null, null, null, 5]))).toBe(3);
  });
  it('ejemplo 2', () => {
    expect(longestConsecutive(arrayToTree([2, null, 3, 2, null, 1]))).toBe(2);
  });
  it('un nodo', () => {
    expect(longestConsecutive(arrayToTree([1]))).toBe(1);
  });
  it('secuencia en rama izquierda', () => {
    expect(longestConsecutive(arrayToTree([1, 2, 5, 3, null, null, 6, 4]))).toBe(4);
  });
  it('valores negativos', () => {
    expect(longestConsecutive(arrayToTree([-2, -1, null, 0]))).toBe(3);
  });
});
