import { getSum } from '../../../ejercicios/1.8-bitManipulation/1.8.1-sum-of-two-integers/solution';

describe('371. Sum of Two Integers', () => {
  it('Ejemplo 1', () => {
    expect(getSum(1, 2)).toBe(3);
  });
  it('Ejemplo 2', () => {
    expect(getSum(2, 3)).toBe(5);
  });
  it('con números negativos', () => {
    expect(getSum(-1, 1)).toBe(0);
  });
  it('ambos negativos', () => {
    expect(getSum(-1000, -1000)).toBe(-2000);
  });
  it('con cero', () => {
    expect(getSum(0, 7)).toBe(7);
  });
});
