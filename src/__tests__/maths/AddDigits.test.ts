import { addDigits } from '../../../ejercicios/1.9-maths/1.9.20-add-digits/solution';

describe('258. Add Digits', () => {
  it('ejemplo 1', () => expect(addDigits(38)).toBe(2));
  it('ejemplo 2', () => expect(addDigits(0)).toBe(0));
  it('un dígito', () => expect(addDigits(7)).toBe(7));
  it('múltiplo de 9', () => expect(addDigits(99)).toBe(9));
  it('máximo', () => expect(addDigits(2147483647)).toBe(1));
});
