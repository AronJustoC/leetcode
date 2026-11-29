import { singleNumber } from '../../../ejercicios/1.8-bitManipulation/1.8.3-single-number-ii/solution';

describe('137. Single Number II', () => {
  it('Ejemplo 1', () => {
    expect(singleNumber([2, 2, 3, 2])).toBe(3);
  });
  it('Ejemplo 2', () => {
    expect(singleNumber([0, 1, 0, 1, 0, 1, 99])).toBe(99);
  });
  it('un solo elemento', () => {
    expect(singleNumber([42])).toBe(42);
  });
  it('con negativos', () => {
    expect(singleNumber([-2, -2, 1, 1, 4, 1, 4, 4, -4, -2])).toBe(-4);
  });
  it('valores extremos de 32 bits', () => {
    expect(singleNumber([-2147483648, 2147483647, 2147483647, 2147483647])).toBe(-2147483648);
  });
});
