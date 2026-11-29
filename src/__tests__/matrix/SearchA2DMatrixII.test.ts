import { searchMatrix } from '../../../ejercicios/1.10-matrix/1.10.4-search-a-2d-matrix-ii/solution';

const M = [
  [1, 4, 7, 11, 15],
  [2, 5, 8, 12, 19],
  [3, 6, 9, 16, 22],
  [10, 13, 14, 17, 24],
  [18, 21, 23, 26, 30],
];

describe('240. Search a 2D Matrix II', () => {
  it('ejemplo 1', () => expect(searchMatrix(M, 5)).toBe(true));
  it('ejemplo 2', () => expect(searchMatrix(M, 20)).toBe(false));
  it('esquinas', () => {
    expect(searchMatrix(M, 1)).toBe(true);
    expect(searchMatrix(M, 30)).toBe(true);
    expect(searchMatrix(M, 18)).toBe(true);
  });
  it('matriz no cuadrada', () => expect(searchMatrix([[1, 2, 3], [4, 5, 6]], 6)).toBe(true));
  it('1x1 no encontrado', () => expect(searchMatrix([[-5]], 5)).toBe(false));
});
