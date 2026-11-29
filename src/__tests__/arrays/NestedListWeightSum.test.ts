import { depthSum, buildNestedList } from '../../../ejercicios/1.6-arrays/1.6.16-nested-list-weight-sum/solution';

describe('339. Nested List Weight Sum', () => {
  it('ejemplo 1', () => expect(depthSum(buildNestedList([[1, 1], 2, [1, 1]]))).toBe(10));
  it('ejemplo 2', () => expect(depthSum(buildNestedList([1, [4, [6]]]))).toBe(27));
  it('ejemplo 3', () => expect(depthSum(buildNestedList([0]))).toBe(0));
  it('listas vacías', () => expect(depthSum(buildNestedList([[], [[]], 3]))).toBe(3));
  it('negativos', () => expect(depthSum(buildNestedList([-1, [-2]]))).toBe(-5));
});
