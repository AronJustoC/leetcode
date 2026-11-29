import { twoSum } from '../../../ejercicios/1.6-arrays/1.6.1-2-sum-ii-input-array-is-sorted/solution';

describe('167. Two Sum II - Input Array Is Sorted', () => {
  it('ejemplo 1', () => expect(twoSum([2, 7, 11, 15], 9)).toEqual([1, 2]));
  it('ejemplo 2', () => expect(twoSum([2, 3, 4], 6)).toEqual([1, 3]));
  it('ejemplo 3', () => expect(twoSum([-1, 0], -1)).toEqual([1, 2]));
  it('duplicados', () => expect(twoSum([0, 0, 3, 4], 0)).toEqual([1, 2]));
  it('extremos del arreglo', () => expect(twoSum([1, 2, 3, 4, 9], 10)).toEqual([1, 5]));
});
