import { majorityElement } from '../../solutions/arrays/MajorityElement';

describe('169. Majority Element', () => {
  it('ejemplo 1', () => expect(majorityElement([3, 2, 3])).toBe(3));
  it('ejemplo 2', () => expect(majorityElement([2, 2, 1, 1, 1, 2, 2])).toBe(2));
  it('un elemento', () => expect(majorityElement([7])).toBe(7));
  it('negativos', () => expect(majorityElement([-1, -1, 5])).toBe(-1));
});
