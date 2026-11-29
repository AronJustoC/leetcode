import { plusOne } from '../../../ejercicios/1.9-maths/1.9.12-plus-one-maths/solution';

describe('66. Plus One', () => {
  it('ejemplo 1', () => expect(plusOne([1, 2, 3])).toEqual([1, 2, 4]));
  it('ejemplo 2', () => expect(plusOne([4, 3, 2, 1])).toEqual([4, 3, 2, 2]));
  it('ejemplo 3', () => expect(plusOne([9])).toEqual([1, 0]));
  it('cero', () => expect(plusOne([0])).toEqual([1]));
  it('todos nueves', () => expect(plusOne([9, 9, 9])).toEqual([1, 0, 0, 0]));
  it('acarreo intermedio', () => expect(plusOne([1, 9, 9])).toEqual([2, 0, 0]));
});
