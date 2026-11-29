import { isPalindrome } from '../../../ejercicios/1.7-strings/1.7.2-valid-palindrome/solution';

describe('125. Valid Palindrome', () => {
  it('Ejemplo 1', () => {
    expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
  });
  it('Ejemplo 2', () => {
    expect(isPalindrome('race a car')).toBe(false);
  });
  it('Ejemplo 3', () => {
    expect(isPalindrome(' ')).toBe(true);
  });
  it('los dígitos cuentan como alfanuméricos', () => {
    expect(isPalindrome('0P')).toBe(false);
  });
  it('solo signos de puntuación', () => {
    expect(isPalindrome('.,!?')).toBe(true);
  });
  it('mezcla de letras y números', () => {
    expect(isPalindrome('1a2-2A1')).toBe(true);
  });
});
