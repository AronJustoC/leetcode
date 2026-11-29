import { isIsomorphic } from '../../../ejercicios/1.7-strings/1.7.5-isomorphic-strings/solution';

describe('205. Isomorphic Strings', () => {
  it('Ejemplo 1', () => {
    expect(isIsomorphic('egg', 'add')).toBe(true);
  });
  it('Ejemplo 2', () => {
    expect(isIsomorphic('foo', 'bar')).toBe(false);
  });
  it('Ejemplo 3', () => {
    expect(isIsomorphic('paper', 'title')).toBe(true);
  });
  it('dos caracteres distintos al mismo destino', () => {
    expect(isIsomorphic('badc', 'baba')).toBe(false);
  });
  it('un solo carácter', () => {
    expect(isIsomorphic('a', 'b')).toBe(true);
  });
  it('carácter mapeado a sí mismo', () => {
    expect(isIsomorphic('ab', 'ab')).toBe(true);
  });
});
