import { subsets } from '../../../ejercicios/1.9-maths/1.9.4-subsets/solution';

const normalize = (res: number[][]): string[] =>
  res.map((s) => [...s].sort((a, b) => a - b).join(',')).sort();

describe('78. Subsets', () => {
  it('ejemplo 1', () => {
    expect(normalize(subsets([1, 2, 3]))).toEqual(
      normalize([[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]),
    );
  });
  it('ejemplo 2', () => {
    expect(normalize(subsets([0]))).toEqual(normalize([[], [0]]));
  });
  it('cantidad de subconjuntos es 2^n', () => {
    expect(subsets([1, 2, 3, 4, 5]).length).toBe(32);
  });
  it('números negativos', () => {
    expect(normalize(subsets([-1, 2]))).toEqual(normalize([[], [-1], [2], [-1, 2]]));
  });
});
