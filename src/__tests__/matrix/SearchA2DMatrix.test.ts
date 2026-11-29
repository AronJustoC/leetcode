import { searchMatrix } from '../../../ejercicios/1.10-matrix/1.10.3-search-a-2d-matrix/solution';

const M = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]];

describe('74. Search a 2D Matrix', () => {
  it('ejemplo 1', () => expect(searchMatrix(M, 3)).toBe(true));
  it('ejemplo 2', () => expect(searchMatrix(M, 13)).toBe(false));
  it('primer y último elemento', () => {
    expect(searchMatrix(M, 1)).toBe(true);
    expect(searchMatrix(M, 60)).toBe(true);
  });
  it('fuera de rango', () => {
    expect(searchMatrix(M, 0)).toBe(false);
    expect(searchMatrix(M, 61)).toBe(false);
  });
  it('1x1', () => expect(searchMatrix([[5]], 5)).toBe(true));
});
