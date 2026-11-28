import { integerBreak } from '../../solutions/maths/IntegerBreak';

describe('343. Integer Break', () => {
  it('ejemplo 1', () => expect(integerBreak(2)).toBe(1));
  it('ejemplo 2', () => expect(integerBreak(10)).toBe(36));
  it('n = 3', () => expect(integerBreak(3)).toBe(2));
  it('n = 4', () => expect(integerBreak(4)).toBe(4));
  it('máximo', () => expect(integerBreak(58)).toBe(1549681956));
});
