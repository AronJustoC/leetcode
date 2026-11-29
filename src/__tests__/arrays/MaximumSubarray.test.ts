import { maxSubArray } from '../../../ejercicios/1.6-arrays/1.6.26-maximum-subarray/solution';

describe('53. Maximum Subarray', () => {
  it('ejemplo 1', () => expect(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])).toBe(6));
  it('ejemplo 2', () => expect(maxSubArray([1])).toBe(1));
  it('ejemplo 3', () => expect(maxSubArray([5, 4, -1, 7, 8])).toBe(23));
  it('todos negativos', () => expect(maxSubArray([-3, -1, -2])).toBe(-1));
  it('un negativo', () => expect(maxSubArray([-5])).toBe(-5));
});
