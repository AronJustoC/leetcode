import { maxArea } from '../../solutions/arrays/ContainerWithMostWater';

describe('11. Container With Most Water', () => {
  it('ejemplo 1', () => expect(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])).toBe(49));
  it('ejemplo 2', () => expect(maxArea([1, 1])).toBe(1));
  it('alturas cero', () => expect(maxArea([0, 0, 0])).toBe(0));
  it('extremos altos', () => expect(maxArea([5, 1, 1, 5])).toBe(15));
  it('creciente', () => expect(maxArea([1, 2, 3, 4, 5])).toBe(6));
});
