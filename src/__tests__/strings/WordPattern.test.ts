import { wordPattern } from '../../../ejercicios/1.7-strings/1.7.3-word-pattern/solution';

describe('290. Word Pattern', () => {
  it('Ejemplo 1', () => {
    expect(wordPattern('abba', 'dog cat cat dog')).toBe(true);
  });
  it('Ejemplo 2', () => {
    expect(wordPattern('abba', 'dog cat cat fish')).toBe(false);
  });
  it('Ejemplo 3', () => {
    expect(wordPattern('aaaa', 'dog cat cat dog')).toBe(false);
  });
  it('dos letras a la misma palabra', () => {
    expect(wordPattern('abba', 'dog dog dog dog')).toBe(false);
  });
  it('distinta cantidad de letras y palabras', () => {
    expect(wordPattern('aaa', 'aa aa aa aa')).toBe(false);
  });
  it('una letra y una palabra', () => {
    expect(wordPattern('a', 'hello')).toBe(true);
  });
});
