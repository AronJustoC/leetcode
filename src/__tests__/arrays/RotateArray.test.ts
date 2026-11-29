import { rotate } from '../../../ejercicios/1.6-arrays/1.6.4-rotate-array/solution';

function run(nums: number[], k: number): number[] {
  rotate(nums, k);
  return nums;
}

describe('189. Rotate Array', () => {
  it('ejemplo 1', () => expect(run([1, 2, 3, 4, 5, 6, 7], 3)).toEqual([5, 6, 7, 1, 2, 3, 4]));
  it('ejemplo 2', () => expect(run([-1, -100, 3, 99], 2)).toEqual([3, 99, -1, -100]));
  it('k = 0', () => expect(run([1, 2, 3], 0)).toEqual([1, 2, 3]));
  it('k mayor que la longitud', () => expect(run([1, 2], 3)).toEqual([2, 1]));
  it('un solo elemento', () => expect(run([1], 5)).toEqual([1]));
});
