import { isUgly } from '../../../ejercicios/1.9-maths/1.9.21-ugly-number/solution';

describe('263. Ugly Number', () => {
  it('ejemplo 1', () => expect(isUgly(6)).toBe(true));
  it('ejemplo 2', () => expect(isUgly(1)).toBe(true));
  it('ejemplo 3', () => expect(isUgly(14)).toBe(false));
  it('cero no es feo', () => expect(isUgly(0)).toBe(false));
  it('negativo no es feo', () => expect(isUgly(-6)).toBe(false));
  it('potencias combinadas', () => expect(isUgly(2 * 2 * 3 * 5 * 5)).toBe(true));
});
