import { trap } from '../../../ejercicios/1.6-arrays/1.6.25-trapping-rain-water/solution';

describe('42. Trapping Rain Water', () => {
  it('ejemplo 1', () => expect(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])).toBe(6));
  it('ejemplo 2', () => expect(trap([4, 2, 0, 3, 2, 5])).toBe(9));
  it('una barra', () => expect(trap([5])).toBe(0));
  it('monótono creciente', () => expect(trap([1, 2, 3, 4])).toBe(0));
  it('valle simple', () => expect(trap([3, 0, 3])).toBe(3));
});
