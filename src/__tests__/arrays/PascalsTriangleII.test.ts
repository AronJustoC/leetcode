import { getRow } from '../../../ejercicios/1.6-arrays/1.6.30-pascal-s-triangle-ii/solution';

describe("119. Pascal's Triangle II", () => {
  it('ejemplo 1', () => expect(getRow(3)).toEqual([1, 3, 3, 1]));
  it('ejemplo 2', () => expect(getRow(0)).toEqual([1]));
  it('ejemplo 3', () => expect(getRow(1)).toEqual([1, 1]));
  it('fila 4', () => expect(getRow(4)).toEqual([1, 4, 6, 4, 1]));
  it('fila 33 (máximo)', () => {
    const row = getRow(33);
    expect(row).toHaveLength(34);
    expect(row[16]).toBe(1166803110);
  });
});
