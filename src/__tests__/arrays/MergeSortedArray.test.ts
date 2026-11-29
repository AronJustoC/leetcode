import { merge } from '../../../ejercicios/1.6-arrays/1.6.20-merge-sorted-array/solution';

function run(nums1: number[], m: number, nums2: number[], n: number): number[] {
  merge(nums1, m, nums2, n);
  return nums1;
}

describe('88. Merge Sorted Array', () => {
  it('ejemplo 1', () => expect(run([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3)).toEqual([1, 2, 2, 3, 5, 6]));
  it('ejemplo 2', () => expect(run([1], 1, [], 0)).toEqual([1]));
  it('ejemplo 3', () => expect(run([0], 0, [1], 1)).toEqual([1]));
  it('nums2 menor que todo', () => expect(run([4, 5, 6, 0, 0, 0], 3, [1, 2, 3], 3)).toEqual([1, 2, 3, 4, 5, 6]));
  it('negativos', () => expect(run([-1, 0, 0], 1, [-3, 2], 2)).toEqual([-3, -1, 2]));
});
