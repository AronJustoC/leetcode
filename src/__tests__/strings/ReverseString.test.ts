import { reverseString } from '../../../ejercicios/1.7-strings/1.7.6-reverse-string/solution';

const run = (input: string[]): string[] => {
  const s = [...input];
  reverseString(s);
  return s;
};

describe('344. Reverse String', () => {
  it('Ejemplo 1', () => {
    expect(run(['h', 'e', 'l', 'l', 'o'])).toEqual(['o', 'l', 'l', 'e', 'h']);
  });
  it('Ejemplo 2', () => {
    expect(run(['H', 'a', 'n', 'n', 'a', 'h'])).toEqual(['h', 'a', 'n', 'n', 'a', 'H']);
  });
  it('un solo carácter', () => {
    expect(run(['a'])).toEqual(['a']);
  });
  it('dos caracteres', () => {
    expect(run(['a', 'b'])).toEqual(['b', 'a']);
  });
  it('modifica el arreglo in-place', () => {
    const s = ['x', 'y', 'z'];
    const ref = s;
    reverseString(s);
    expect(ref).toBe(s);
    expect(s).toEqual(['z', 'y', 'x']);
  });
});
