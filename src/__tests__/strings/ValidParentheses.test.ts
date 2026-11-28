import { isValid } from '../../solutions/strings/ValidParentheses';

describe('20. Valid Parentheses', () => {
  it('Ejemplo 1', () => {
    expect(isValid('()')).toBe(true);
  });
  it('Ejemplo 2', () => {
    expect(isValid('()[]{}')).toBe(true);
  });
  it('Ejemplo 3', () => {
    expect(isValid('(]')).toBe(false);
  });
  it('Ejemplo 4', () => {
    expect(isValid('([])')).toBe(true);
  });
  it('Ejemplo 5', () => {
    expect(isValid('([)]')).toBe(false);
  });
  it('un solo paréntesis de apertura', () => {
    expect(isValid('(')).toBe(false);
  });
  it('empieza con paréntesis de cierre', () => {
    expect(isValid('](')).toBe(false);
  });
  it('anidamiento profundo', () => {
    expect(isValid('{[()()]}')).toBe(true);
  });
});
