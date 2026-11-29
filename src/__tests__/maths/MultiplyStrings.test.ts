import { multiply } from '../../../ejercicios/1.9-maths/1.9.14-multiply-strings/solution';

describe('43. Multiply Strings', () => {
  it('ejemplo 1', () => expect(multiply('2', '3')).toBe('6'));
  it('ejemplo 2', () => expect(multiply('123', '456')).toBe('56088'));
  it('multiplicar por cero', () => expect(multiply('9133', '0')).toBe('0'));
  it('acarreos', () => expect(multiply('99', '99')).toBe('9801'));
  it('números grandes', () =>
    expect(multiply('123456789', '987654321')).toBe('121932631112635269'));
});
