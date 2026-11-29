import { countPrimes } from '../../../ejercicios/1.9-maths/1.9.11-count-primes/solution';

describe('204. Count Primes', () => {
  it('ejemplo 1', () => expect(countPrimes(10)).toBe(4));
  it('ejemplo 2', () => expect(countPrimes(0)).toBe(0));
  it('ejemplo 3', () => expect(countPrimes(1)).toBe(0));
  it('n = 2 (estrictamente menor)', () => expect(countPrimes(2)).toBe(0));
  it('n = 3', () => expect(countPrimes(3)).toBe(1));
  it('n grande', () => expect(countPrimes(5000000)).toBe(348513));
});
