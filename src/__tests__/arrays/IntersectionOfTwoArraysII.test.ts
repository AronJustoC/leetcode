import { intersect } from '../../../ejercicios/1.6-arrays/1.6.19-intersection-of-two-arrays-ii/solution';

const sort = (a: number[]) => [...a].sort((x, y) => x - y);

describe('350. Intersection of Two Arrays II', () => {
  it('ejemplo 1', () => expect(sort(intersect([1, 2, 2, 1], [2, 2]))).toEqual([2, 2]));
  it('ejemplo 2', () => expect(sort(intersect([4, 9, 5], [9, 4, 9, 8, 4]))).toEqual([4, 9]));
  it('sin intersección', () => expect(intersect([1, 2], [3, 4])).toEqual([]));
  it('arreglos idénticos', () => expect(sort(intersect([1, 1, 3], [3, 1, 1]))).toEqual([1, 1, 3]));
});
