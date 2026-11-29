import { maxProfit } from '../../../ejercicios/1.6-arrays/1.6.27-best-time-to-buy-and-sell-stock-ii/solution';

describe('122. Best Time to Buy and Sell Stock II', () => {
  it('ejemplo 1', () => expect(maxProfit([7, 1, 5, 3, 6, 4])).toBe(7));
  it('ejemplo 2', () => expect(maxProfit([1, 2, 3, 4, 5])).toBe(4));
  it('ejemplo 3', () => expect(maxProfit([7, 6, 4, 3, 1])).toBe(0));
  it('un solo día', () => expect(maxProfit([3])).toBe(0));
  it('zigzag', () => expect(maxProfit([1, 3, 1, 3])).toBe(4));
});
