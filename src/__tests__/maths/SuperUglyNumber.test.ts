import { nthSuperUglyNumber } from '../../../ejercicios/1.9-maths/1.9.23-super-ugly-number/solution';

describe('313. Super Ugly Number', () => {
  it('ejemplo 1', () => expect(nthSuperUglyNumber(12, [2, 7, 13, 19])).toBe(32));
  it('ejemplo 2', () => expect(nthSuperUglyNumber(1, [2, 3, 5])).toBe(1));
  it('un solo primo', () => expect(nthSuperUglyNumber(5, [3])).toBe(81));
  it('equivale a Ugly Number II', () => expect(nthSuperUglyNumber(10, [2, 3, 5])).toBe(12));
});
