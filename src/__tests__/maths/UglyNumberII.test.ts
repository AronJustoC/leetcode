import { nthUglyNumber } from '../../../ejercicios/1.9-maths/1.9.22-ugly-number-ii/solution';

describe('264. Ugly Number II', () => {
  it('ejemplo 1', () => expect(nthUglyNumber(10)).toBe(12));
  it('ejemplo 2', () => expect(nthUglyNumber(1)).toBe(1));
  it('n = 7 (salta el 7)', () => expect(nthUglyNumber(7)).toBe(8));
  it('n = 11', () => expect(nthUglyNumber(11)).toBe(15));
  it('máximo', () => expect(nthUglyNumber(1690)).toBe(2123366400));
});
