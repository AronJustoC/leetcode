import { convertToTitle } from '../../../ejercicios/1.9-maths/1.9.8-excel-sheet-column-title/solution';

describe('168. Excel Sheet Column Title', () => {
  it('ejemplo 1', () => expect(convertToTitle(1)).toBe('A'));
  it('ejemplo 2', () => expect(convertToTitle(28)).toBe('AB'));
  it('ejemplo 3', () => expect(convertToTitle(701)).toBe('ZY'));
  it('26 es Z', () => expect(convertToTitle(26)).toBe('Z'));
  it('52 es AZ', () => expect(convertToTitle(52)).toBe('AZ'));
  it('máximo', () => expect(convertToTitle(2147483647)).toBe('FXSHRXW'));
});
