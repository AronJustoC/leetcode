import { intersection } from '../../../ejercicios/1.6-arrays/1.6.22-intersection-of-two-arrays/solution';

const sort = (a: number[]) => [...a].sort((x, y) => x - y);

describe('349. Intersection of Two Arrays', () => {
  it('ejemplo 1', () => expect(sort(intersection([1, 2, 2, 1], [2, 2]))).toEqual([2]));
  it('ejemplo 2', () => expect(sort(intersection([4, 9, 5], [9, 4, 9, 8, 4]))).toEqual([4, 9]));
  it('sin intersección', () => expect(intersection([1], [2])).toEqual([]));
  it('resultado único', () => expect(sort(intersection([3, 3, 1], [3, 1, 1]))).toEqual([1, 3]));
});
