import { findKthLargest } from '../../../ejercicios/1.5-heaps/1.5.2-kth-largest-element-in-an-array/solution';

describe('215. Kth Largest Element in an Array', () => {
  it('Ejemplo 1', () => expect(findKthLargest([3, 2, 1, 5, 6, 4], 2)).toBe(5));
  it('Ejemplo 2', () => expect(findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4)).toBe(4));
  it('un solo elemento', () => expect(findKthLargest([1], 1)).toBe(1));
  it('k = longitud (mínimo)', () => expect(findKthLargest([7, -3, 5], 3)).toBe(-3));
  it('todos iguales', () => expect(findKthLargest([2, 2, 2, 2], 3)).toBe(2));
});
