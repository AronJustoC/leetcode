import { maxProfit } from '../../../ejercicios/1.6-arrays/1.6.10-best-time-to-buy-and-sell-stock/solution';

describe('121. Best Time to Buy and Sell Stock', () => {
  it('ejemplo 1', () => expect(maxProfit([7, 1, 5, 3, 6, 4])).toBe(5));
  it('ejemplo 2', () => expect(maxProfit([7, 6, 4, 3, 1])).toBe(0));
  it('un solo día', () => expect(maxProfit([5])).toBe(0));
  it('precios iguales', () => expect(maxProfit([3, 3, 3])).toBe(0));
  it('mínimo después del máximo', () => expect(maxProfit([2, 4, 1, 3])).toBe(2));
});
