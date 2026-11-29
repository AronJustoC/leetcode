import { isPowerOfFour } from '../../../ejercicios/1.9-maths/1.9.19-power-of-four/solution';

describe('342. Power of Four', () => {
  it('ejemplo 1', () => expect(isPowerOfFour(16)).toBe(true));
  it('ejemplo 2', () => expect(isPowerOfFour(5)).toBe(false));
  it('ejemplo 3', () => expect(isPowerOfFour(1)).toBe(true));
  it('potencia de dos pero no de cuatro', () => expect(isPowerOfFour(8)).toBe(false));
  it('cero y negativos', () => {
    expect(isPowerOfFour(0)).toBe(false);
    expect(isPowerOfFour(-16)).toBe(false);
  });
  it('mayor potencia de 32 bits', () => expect(isPowerOfFour(1073741824)).toBe(true));
});
