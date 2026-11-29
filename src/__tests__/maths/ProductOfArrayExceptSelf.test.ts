import { productExceptSelf } from '../../../ejercicios/1.9-maths/1.9.16-product-of-array-except-self-maths/solution';

// Normaliza -0 a 0 para comparar con toEqual
const norm = (a: number[]): number[] => a.map((v) => (v === 0 ? 0 : v));

describe('238. Product of Array Except Self', () => {
  it('ejemplo 1', () => expect(norm(productExceptSelf([1, 2, 3, 4]))).toEqual([24, 12, 8, 6]));
  it('ejemplo 2', () =>
    expect(norm(productExceptSelf([-1, 1, 0, -3, 3]))).toEqual([0, 0, 9, 0, 0]));
  it('dos elementos', () => expect(norm(productExceptSelf([3, 5]))).toEqual([5, 3]));
  it('dos ceros', () => expect(norm(productExceptSelf([0, 2, 0]))).toEqual([0, 0, 0]));
  it('negativos', () => expect(norm(productExceptSelf([-1, -2, -3]))).toEqual([6, 3, 2]));
});
