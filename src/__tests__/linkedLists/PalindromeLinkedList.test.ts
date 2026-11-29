import { isPalindrome } from '../../../ejercicios/1.2-linkedLists/1.2.7-palindrome-linked-list/solution';
import { arrayToList } from '../../utils/listHelpers';

describe('234. Palindrome Linked List', () => {
  it('Ejemplo 1', () => expect(isPalindrome(arrayToList([1, 2, 2, 1]))).toBe(true));
  it('Ejemplo 2', () => expect(isPalindrome(arrayToList([1, 2]))).toBe(false));
  it('un solo nodo', () => expect(isPalindrome(arrayToList([7]))).toBe(true));
  it('longitud impar palíndromo', () => expect(isPalindrome(arrayToList([1, 2, 3, 2, 1]))).toBe(true));
  it('impar no palíndromo', () => expect(isPalindrome(arrayToList([1, 2, 3, 1, 1]))).toBe(false));
});
