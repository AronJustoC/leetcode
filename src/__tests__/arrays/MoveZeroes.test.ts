import { moveZeroes } from '../../solutions/arrays/MoveZeroes';

function run(nums: number[]): number[] {
  moveZeroes(nums);
  return nums;
}

describe('283. Move Zeroes', () => {
  it('ejemplo 1', () => expect(run([0, 1, 0, 3, 12])).toEqual([1, 3, 12, 0, 0]));
  it('ejemplo 2', () => expect(run([0])).toEqual([0]));
  it('sin ceros', () => expect(run([1, 2, 3])).toEqual([1, 2, 3]));
  it('ceros al final ya', () => expect(run([4, 0, 0])).toEqual([4, 0, 0]));
  it('negativos', () => expect(run([0, -1, 0, -2])).toEqual([-1, -2, 0, 0]));
});
