import { reverse } from '../../../ejercicios/1.9-maths/1.9.1-reverse-integer/solution';

describe('7. Reverse Integer', () => {
  it('ejemplo 1', () => expect(reverse(123)).toBe(321));
  it('ejemplo 2', () => expect(reverse(-123)).toBe(-321));
  it('ejemplo 3', () => expect(reverse(120)).toBe(21));
  it('cero', () => expect(reverse(0)).toBe(0));
  it('overflow positivo devuelve 0', () => expect(reverse(1534236469)).toBe(0));
  it('overflow negativo devuelve 0', () => expect(reverse(-2147483648)).toBe(0));
});
