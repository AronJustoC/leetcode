import { removeElement } from '../../../ejercicios/1.6-arrays/1.6.18-remove-element/solution';

function check(nums: number[], val: number, expected: number[]): void {
  const k = removeElement(nums, val);
  expect(k).toBe(expected.length);
  const sort = (a: number[]) => [...a].sort((x, y) => x - y);
  expect(sort(nums.slice(0, k))).toEqual(sort(expected));
}

describe('27. Remove Element', () => {
  it('ejemplo 1', () => check([3, 2, 2, 3], 3, [2, 2]));
  it('ejemplo 2', () => check([0, 1, 2, 2, 3, 0, 4, 2], 2, [0, 0, 1, 3, 4]));
  it('arreglo vacío', () => check([], 1, []));
  it('todos se eliminan', () => check([4, 4, 4], 4, []));
  it('valor ausente', () => check([1, 2, 3], 9, [1, 2, 3]));
});
