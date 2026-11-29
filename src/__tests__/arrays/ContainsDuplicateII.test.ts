import { containsNearbyDuplicate } from '../../../ejercicios/1.6-arrays/1.6.13-contains-duplicate-ii/solution';

describe('219. Contains Duplicate II', () => {
  it('ejemplo 1', () => expect(containsNearbyDuplicate([1, 2, 3, 1], 3)).toBe(true));
  it('ejemplo 2', () => expect(containsNearbyDuplicate([1, 0, 1, 1], 1)).toBe(true));
  it('ejemplo 3', () => expect(containsNearbyDuplicate([1, 2, 3, 1, 2, 3], 2)).toBe(false));
  it('k = 0', () => expect(containsNearbyDuplicate([1, 1], 0)).toBe(false));
  it('un elemento', () => expect(containsNearbyDuplicate([1], 5)).toBe(false));
});
