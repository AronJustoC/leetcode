import { generate } from '../../../ejercicios/1.6-arrays/1.6.29-pascal-s-triangle/solution';

describe("118. Pascal's Triangle", () => {
  it('ejemplo 1', () =>
    expect(generate(5)).toEqual([[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]]));
  it('ejemplo 2', () => expect(generate(1)).toEqual([[1]]));
  it('dos filas', () => expect(generate(2)).toEqual([[1], [1, 1]]));
  it('30 filas: última fila', () => {
    const rows = generate(30);
    expect(rows).toHaveLength(30);
    expect(rows[29][15]).toBe(77558760);
  });
});
