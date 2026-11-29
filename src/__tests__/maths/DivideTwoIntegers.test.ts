import { divide } from '../../../ejercicios/1.9-maths/1.9.13-divide-two-integers/solution';

describe('29. Divide Two Integers', () => {
  it('ejemplo 1', () => expect(divide(10, 3)).toBe(3));
  it('ejemplo 2', () => expect(divide(7, -3)).toBe(-2));
  it('overflow se satura', () => expect(divide(-2147483648, -1)).toBe(2147483647));
  it('mínimo entre 1', () => expect(divide(-2147483648, 1)).toBe(-2147483648));
  it('dividendo cero', () => expect(divide(0, 5)).toBe(0));
  it('ambos negativos', () => expect(divide(-10, -2)).toBe(5));
});
