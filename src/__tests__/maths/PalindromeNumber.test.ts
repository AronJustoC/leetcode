import { isPalindrome } from '../../solutions/maths/PalindromeNumber';

describe('9. Palindrome Number', () => {
  it('ejemplo 1', () => expect(isPalindrome(121)).toBe(true));
  it('ejemplo 2', () => expect(isPalindrome(-121)).toBe(false));
  it('ejemplo 3', () => expect(isPalindrome(10)).toBe(false));
  it('cero', () => expect(isPalindrome(0)).toBe(true));
  it('un dígito', () => expect(isPalindrome(7)).toBe(true));
  it('número par de dígitos', () => expect(isPalindrome(1221)).toBe(true));
});
