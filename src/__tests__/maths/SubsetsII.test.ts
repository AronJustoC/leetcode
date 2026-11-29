import { subsetsWithDup } from '../../../ejercicios/1.9-maths/1.9.5-subsets-ii/solution';

const normalize = (res: number[][]): string[] =>
  res.map((s) => [...s].sort((a, b) => a - b).join(',')).sort();

describe('90. Subsets II', () => {
  it('ejemplo 1', () => {
    expect(normalize(subsetsWithDup([1, 2, 2]))).toEqual(
      normalize([[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]),
    );
  });
  it('ejemplo 2', () => {
    expect(normalize(subsetsWithDup([0]))).toEqual(normalize([[], [0]]));
  });
  it('todos iguales', () => {
    expect(normalize(subsetsWithDup([3, 3, 3]))).toEqual(
      normalize([[], [3], [3, 3], [3, 3, 3]]),
    );
  });
  it('entrada desordenada con duplicados', () => {
    expect(normalize(subsetsWithDup([2, 1, 2]))).toEqual(
      normalize([[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]),
    );
  });
});
