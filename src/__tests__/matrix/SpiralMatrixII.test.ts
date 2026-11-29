import { generateMatrix } from '../../../ejercicios/1.10-matrix/1.10.6-spiral-matrix-ii/solution';

describe('59. Spiral Matrix II', () => {
  it('ejemplo 1', () => expect(generateMatrix(3)).toEqual([[1, 2, 3], [8, 9, 4], [7, 6, 5]]));
  it('ejemplo 2', () => expect(generateMatrix(1)).toEqual([[1]]));
  it('n = 2', () => expect(generateMatrix(2)).toEqual([[1, 2], [4, 3]]));
  it('n = 4', () =>
    expect(generateMatrix(4)).toEqual([
      [1, 2, 3, 4],
      [12, 13, 14, 5],
      [11, 16, 15, 6],
      [10, 9, 8, 7],
    ]));
});
