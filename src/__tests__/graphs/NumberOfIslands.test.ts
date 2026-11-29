import { numIslands } from '../../../ejercicios/1.4-graphs/1.4.5-number-of-islands/solution';

const toGrid = (rows: string[]): string[][] => rows.map((r) => r.split(''));

describe('200. Number of Islands', () => {
  it('Ejemplo 1', () => {
    expect(numIslands(toGrid(['11110', '11010', '11000', '00000']))).toBe(1);
  });
  it('Ejemplo 2', () => {
    expect(numIslands(toGrid(['11000', '11000', '00100', '00011']))).toBe(3);
  });
  it('solo agua', () => {
    expect(numIslands(toGrid(['000', '000']))).toBe(0);
  });
  it('una sola celda de tierra', () => {
    expect(numIslands([['1']])).toBe(1);
  });
  it('las diagonales no conectan', () => {
    expect(numIslands(toGrid(['101', '010', '101']))).toBe(5);
  });
});
