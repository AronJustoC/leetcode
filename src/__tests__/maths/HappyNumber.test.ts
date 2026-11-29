import { isHappy } from '../../../ejercicios/1.9-maths/1.9.10-happy-number/solution';

describe('202. Happy Number', () => {
  it('ejemplo 1', () => expect(isHappy(19)).toBe(true));
  it('ejemplo 2', () => expect(isHappy(2)).toBe(false));
  it('uno es feliz', () => expect(isHappy(1)).toBe(true));
  it('7 es feliz', () => expect(isHappy(7)).toBe(true));
  it('valor grande', () => expect(isHappy(2147483647)).toBe(false));
});
