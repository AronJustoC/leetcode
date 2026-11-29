import { fractionToDecimal } from '../../../ejercicios/1.9-maths/1.9.6-fraction-to-recurring-decimal/solution';

describe('166. Fraction to Recurring Decimal', () => {
  it('ejemplo 1', () => expect(fractionToDecimal(1, 2)).toBe('0.5'));
  it('ejemplo 2', () => expect(fractionToDecimal(2, 1)).toBe('2'));
  it('ejemplo 3', () => expect(fractionToDecimal(4, 333)).toBe('0.(012)'));
  it('resultado negativo', () => expect(fractionToDecimal(-1, 6)).toBe('-0.1(6)'));
  it('numerador cero', () => expect(fractionToDecimal(0, -5)).toBe('0'));
  it('valores extremos', () => expect(fractionToDecimal(-2147483648, -1)).toBe('2147483648'));
});
