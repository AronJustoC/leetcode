import { removeDuplicates } from '../../../ejercicios/1.6-arrays/1.6.15-remove-duplicates-from-sorted-array/solution';

function check(nums: number[], expected: number[]): void {
  const k = removeDuplicates(nums);
  expect(k).toBe(expected.length);
  expect(nums.slice(0, k)).toEqual(expected);
}

describe('26. Remove Duplicates from Sorted Array', () => {
  it('ejemplo 1', () => check([1, 1, 2], [1, 2]));
  it('ejemplo 2', () => check([0, 0, 1, 1, 1, 2, 2, 3, 3, 4], [0, 1, 2, 3, 4]));
  it('un elemento', () => check([5], [5]));
  it('todos iguales', () => check([2, 2, 2, 2], [2]));
  it('sin duplicados', () => check([-3, -1, 0, 4], [-3, -1, 0, 4]));
});
