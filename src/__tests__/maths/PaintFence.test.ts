import { numWays } from '../../../ejercicios/1.9-maths/1.9.26-paint-fence/solution';

describe('276. Paint Fence', () => {
  it('ejemplo 1', () => expect(numWays(3, 2)).toBe(6));
  it('ejemplo 2', () => expect(numWays(1, 1)).toBe(1));
  it('ejemplo 3', () => expect(numWays(7, 2)).toBe(42));
  it('dos postes', () => expect(numWays(2, 3)).toBe(9));
  it('un color y tres postes', () => expect(numWays(3, 1)).toBe(0));
});
