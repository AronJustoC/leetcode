import { singleNumber } from '../../../ejercicios/1.8-bitManipulation/1.8.2-single-number/solution';

describe('136. Single Number', () => {
  it('Ejemplo 1', () => {
    expect(singleNumber([2, 2, 1])).toBe(1);
  });
  it('Ejemplo 2', () => {
    expect(singleNumber([4, 1, 2, 1, 2])).toBe(4);
  });
  it('Ejemplo 3', () => {
    expect(singleNumber([1])).toBe(1);
  });
  it('con negativos', () => {
    expect(singleNumber([-3, 5, 5])).toBe(-3);
  });
  it('el único es cero', () => {
    expect(singleNumber([7, 0, 7])).toBe(0);
  });
});
