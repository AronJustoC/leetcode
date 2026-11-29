import { titleToNumber } from '../../../ejercicios/1.9-maths/1.9.7-excel-sheet-column-number/solution';

describe('171. Excel Sheet Column Number', () => {
  it('ejemplo 1', () => expect(titleToNumber('A')).toBe(1));
  it('ejemplo 2', () => expect(titleToNumber('AB')).toBe(28));
  it('ejemplo 3', () => expect(titleToNumber('ZY')).toBe(701));
  it('Z', () => expect(titleToNumber('Z')).toBe(26));
  it('máximo', () => expect(titleToNumber('FXSHRXW')).toBe(2147483647));
});
