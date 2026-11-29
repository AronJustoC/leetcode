import { reverseVowels } from '../../../ejercicios/1.6-arrays/1.6.21-reverse-vowels-of-a-string/solution';

describe('345. Reverse Vowels of a String', () => {
  it('ejemplo 1', () => expect(reverseVowels('IceCreAm')).toBe('AceCreIm'));
  it('ejemplo 2', () => expect(reverseVowels('leetcode')).toBe('leotcede'));
  it('sin vocales', () => expect(reverseVowels('xyz')).toBe('xyz'));
  it('un carácter', () => expect(reverseVowels('a')).toBe('a'));
  it('mayúsculas y minúsculas', () => expect(reverseVowels('aA')).toBe('Aa'));
});
