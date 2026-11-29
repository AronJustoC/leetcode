import { threeSumSmaller } from '../../../ejercicios/1.6-arrays/1.6.5-3sum-smaller/solution';

describe('259. 3Sum Smaller', () => {
  it('ejemplo 1', () => expect(threeSumSmaller([-2, 0, 1, 3], 2)).toBe(2));
  it('ejemplo 2', () => expect(threeSumSmaller([], 0)).toBe(0));
  it('ejemplo 3', () => expect(threeSumSmaller([0], 0)).toBe(0));
  it('todas las tripletas válidas', () => expect(threeSumSmaller([1, 1, 1, 1], 4)).toBe(4));
  it('ninguna válida', () => expect(threeSumSmaller([3, 1, 0, -2], -5)).toBe(0));
});
