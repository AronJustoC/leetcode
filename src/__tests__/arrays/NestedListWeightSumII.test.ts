import { depthSumInverse } from '../../../ejercicios/1.6-arrays/1.6.17-nested-list-weight-sum-ii/solution';
import { buildNestedList } from '../../../ejercicios/1.6-arrays/1.6.17-nested-list-weight-sum-ii/solution';

describe('364. Nested List Weight Sum II', () => {
  it('ejemplo 1', () => expect(depthSumInverse(buildNestedList([[1, 1], 2, [1, 1]]))).toBe(8));
  it('ejemplo 2', () => expect(depthSumInverse(buildNestedList([1, [4, [6]]]))).toBe(17));
  it('lista plana', () => expect(depthSumInverse(buildNestedList([1, 2, 3]))).toBe(6));
  it('un solo entero profundo', () => expect(depthSumInverse(buildNestedList([[[5]]]))).toBe(5));
});
