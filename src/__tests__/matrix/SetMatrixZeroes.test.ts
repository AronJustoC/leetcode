import { setZeroes } from '../../../ejercicios/1.10-matrix/1.10.2-set-matrix-zeroes/solution';

describe('73. Set Matrix Zeroes', () => {
  it('ejemplo 1', () => {
    const m = [[1, 1, 1], [1, 0, 1], [1, 1, 1]];
    setZeroes(m);
    expect(m).toEqual([[1, 0, 1], [0, 0, 0], [1, 0, 1]]);
  });
  it('ejemplo 2', () => {
    const m = [[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]];
    setZeroes(m);
    expect(m).toEqual([[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]]);
  });
  it('sin ceros no cambia', () => {
    const m = [[1, 2], [3, 4]];
    setZeroes(m);
    expect(m).toEqual([[1, 2], [3, 4]]);
  });
  it('1x1 con cero', () => {
    const m = [[0]];
    setZeroes(m);
    expect(m).toEqual([[0]]);
  });
  it('una sola fila', () => {
    const m = [[1, 0, 3]];
    setZeroes(m);
    expect(m).toEqual([[0, 0, 0]]);
  });
});
