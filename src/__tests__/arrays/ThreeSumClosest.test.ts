import { threeSumClosest } from '../../../ejercicios/1.6-arrays/1.6.6-3sum-closest/solution';

describe('16. 3Sum Closest', () => {
  it('ejemplo 1', () => expect(threeSumClosest([-1, 2, 1, -4], 1)).toBe(2));
  it('ejemplo 2', () => expect(threeSumClosest([0, 0, 0], 1)).toBe(0));
  it('suma exacta', () => expect(threeSumClosest([1, 2, 3, 4], 9)).toBe(9));
  it('target muy grande', () => expect(threeSumClosest([1, 1, 1, 0], 100)).toBe(3));
  it('negativos', () => expect(threeSumClosest([-5, -3, -1, 0], -10)).toBe(-9));
});
