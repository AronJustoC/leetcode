import { isPowerOfThree } from '../../../ejercicios/1.9-maths/1.9.17-power-of-three/solution';

describe('326. Power of Three', () => {
  it('ejemplo 1', () => expect(isPowerOfThree(27)).toBe(true));
  it('ejemplo 2', () => expect(isPowerOfThree(0)).toBe(false));
  it('ejemplo 3', () => expect(isPowerOfThree(-1)).toBe(false));
  it('uno es 3^0', () => expect(isPowerOfThree(1)).toBe(true));
  it('mayor potencia de 32 bits', () => expect(isPowerOfThree(1162261467)).toBe(true));
  it('múltiplo de 3 no potencia', () => expect(isPowerOfThree(45)).toBe(false));
});
