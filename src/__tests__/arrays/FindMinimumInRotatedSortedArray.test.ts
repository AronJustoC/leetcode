import { findMin } from '../../../ejercicios/1.6-arrays/1.6.28-find-minimum-in-rotated-sorted-array/solution';

describe('153. Find Minimum in Rotated Sorted Array', () => {
  it('ejemplo 1', () => expect(findMin([3, 4, 5, 1, 2])).toBe(1));
  it('ejemplo 2', () => expect(findMin([4, 5, 6, 7, 0, 1, 2])).toBe(0));
  it('ejemplo 3', () => expect(findMin([11, 13, 15, 17])).toBe(11));
  it('un elemento', () => expect(findMin([1])).toBe(1));
  it('dos elementos rotados', () => expect(findMin([2, 1])).toBe(1));
  it('mínimo al final', () => expect(findMin([2, 3, 4, 5, -1])).toBe(-1));
});
