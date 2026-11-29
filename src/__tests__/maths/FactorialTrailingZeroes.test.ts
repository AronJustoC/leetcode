import { trailingZeroes } from '../../../ejercicios/1.9-maths/1.9.9-factorial-trailing-zeroes/solution';

describe('172. Factorial Trailing Zeroes', () => {
  it('ejemplo 1', () => expect(trailingZeroes(3)).toBe(0));
  it('ejemplo 2', () => expect(trailingZeroes(5)).toBe(1));
  it('ejemplo 3', () => expect(trailingZeroes(0)).toBe(0));
  it('25 aporta dos cincos', () => expect(trailingZeroes(25)).toBe(6));
  it('máximo', () => expect(trailingZeroes(10000)).toBe(2499));
});
