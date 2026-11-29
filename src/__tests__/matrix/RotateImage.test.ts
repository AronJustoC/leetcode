import { rotate } from '../../../ejercicios/1.10-matrix/1.10.1-rotate-image/solution';

describe('48. Rotate Image', () => {
  it('ejemplo 1', () => {
    const m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
    rotate(m);
    expect(m).toEqual([[7, 4, 1], [8, 5, 2], [9, 6, 3]]);
  });
  it('ejemplo 2', () => {
    const m = [[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]];
    rotate(m);
    expect(m).toEqual([[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]]);
  });
  it('1x1', () => {
    const m = [[42]];
    rotate(m);
    expect(m).toEqual([[42]]);
  });
  it('2x2', () => {
    const m = [[1, 2], [3, 4]];
    rotate(m);
    expect(m).toEqual([[3, 1], [4, 2]]);
  });
  it('cuatro rotaciones devuelven la original', () => {
    const m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
    for (let i = 0; i < 4; i++) rotate(m);
    expect(m).toEqual([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);
  });
});
