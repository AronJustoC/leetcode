import { productExceptSelf } from '../../../ejercicios/1.6-arrays/1.6.24-product-of-array-except-self/solution';

// Normaliza -0 a 0 para comparar
const norm = (a: number[]) => a.map((x) => (x === 0 ? 0 : x));

describe('238. Product of Array Except Self', () => {
  it('ejemplo 1', () => expect(norm(productExceptSelf([1, 2, 3, 4]))).toEqual([24, 12, 8, 6]));
  it('ejemplo 2', () => expect(norm(productExceptSelf([-1, 1, 0, -3, 3]))).toEqual([0, 0, 9, 0, 0]));
  it('dos elementos', () => expect(norm(productExceptSelf([2, 3]))).toEqual([3, 2]));
  it('dos ceros', () => expect(norm(productExceptSelf([0, 4, 0]))).toEqual([0, 0, 0]));
});
