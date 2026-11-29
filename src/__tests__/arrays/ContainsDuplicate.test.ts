import { containsDuplicate } from '../../../ejercicios/1.6-arrays/1.6.3-contains-duplicate/solution';

describe('217. Contains Duplicate', () => {
  it('ejemplo 1', () => expect(containsDuplicate([1, 2, 3, 1])).toBe(true));
  it('ejemplo 2', () => expect(containsDuplicate([1, 2, 3, 4])).toBe(false));
  it('ejemplo 3', () => expect(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])).toBe(true));
  it('un solo elemento', () => expect(containsDuplicate([7])).toBe(false));
  it('negativos y cero', () => expect(containsDuplicate([0, -1, -1])).toBe(true));
});
