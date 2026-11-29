import { threeSum } from '../../../ejercicios/1.6-arrays/1.6.7-3sum/solution';

function normalize(res: number[][]): string[] {
  return res.map((t) => [...t].sort((a, b) => a - b).join(',')).sort();
}

describe('15. 3Sum', () => {
  it('ejemplo 1', () =>
    expect(normalize(threeSum([-1, 0, 1, 2, -1, -4]))).toEqual(normalize([[-1, -1, 2], [-1, 0, 1]])));
  it('ejemplo 2', () => expect(threeSum([0, 1, 1])).toEqual([]));
  it('ejemplo 3', () => expect(normalize(threeSum([0, 0, 0]))).toEqual(['0,0,0']));
  it('muchos ceros sin duplicar', () => expect(normalize(threeSum([0, 0, 0, 0, 0]))).toEqual(['0,0,0']));
  it('varias tripletas', () =>
    expect(normalize(threeSum([-2, 0, 1, 1, 2]))).toEqual(normalize([[-2, 0, 2], [-2, 1, 1]])));
});
