import { myPow } from '../../../ejercicios/1.9-maths/1.9.3-pow-x-n/solution';

describe('50. Pow(x, n)', () => {
  it('ejemplo 1', () => expect(myPow(2.0, 10)).toBeCloseTo(1024.0, 5));
  it('ejemplo 2', () => expect(myPow(2.1, 3)).toBeCloseTo(9.261, 5));
  it('ejemplo 3', () => expect(myPow(2.0, -2)).toBeCloseTo(0.25, 5));
  it('exponente cero', () => expect(myPow(5.5, 0)).toBeCloseTo(1, 5));
  it('base negativa exponente impar', () => expect(myPow(-2, 3)).toBeCloseTo(-8, 5));
  it('exponente mínimo de 32 bits', () => expect(myPow(1.0, -2147483648)).toBeCloseTo(1, 5));
});
