import { isAnagram } from '../../../ejercicios/1.7-strings/1.7.1-valid-anagram/solution';

describe('242. Valid Anagram', () => {
  it('Ejemplo 1', () => {
    expect(isAnagram('anagram', 'nagaram')).toBe(true);
  });
  it('Ejemplo 2', () => {
    expect(isAnagram('rat', 'car')).toBe(false);
  });
  it('longitudes distintas', () => {
    expect(isAnagram('a', 'ab')).toBe(false);
  });
  it('misma letras con distinta frecuencia', () => {
    expect(isAnagram('aacc', 'ccac')).toBe(false);
  });
  it('un solo carácter igual', () => {
    expect(isAnagram('z', 'z')).toBe(true);
  });
});
