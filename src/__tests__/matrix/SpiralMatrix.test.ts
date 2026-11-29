import { spiralOrder } from '../../../ejercicios/1.10-matrix/1.10.5-spiral-matrix/solution';

describe('54. Spiral Matrix', () => {
  it('ejemplo 1', () =>
    expect(spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]])).toEqual([1, 2, 3, 6, 9, 8, 7, 4, 5]));
  it('ejemplo 2', () =>
    expect(spiralOrder([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]])).toEqual([
      1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7,
    ]));
  it('una fila', () => expect(spiralOrder([[1, 2, 3]])).toEqual([1, 2, 3]));
  it('una columna', () => expect(spiralOrder([[1], [2], [3]])).toEqual([1, 2, 3]));
  it('1x1', () => expect(spiralOrder([[7]])).toEqual([7]));
});
