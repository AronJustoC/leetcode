import { missingNumber } from '../../../ejercicios/1.6-arrays/1.6.32-missing-number/solution';

describe('268. Missing Number', () => {
  it('ejemplo 1', () => expect(missingNumber([3, 0, 1])).toBe(2));
  it('ejemplo 2', () => expect(missingNumber([0, 1])).toBe(2));
  it('ejemplo 3', () => expect(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1])).toBe(8));
  it('falta el cero', () => expect(missingNumber([1])).toBe(0));
  it('falta n', () => expect(missingNumber([0])).toBe(1));
});
