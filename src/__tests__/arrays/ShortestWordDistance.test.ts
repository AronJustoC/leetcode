import { shortestDistance } from '../../solutions/arrays/ShortestWordDistance';

describe('243. Shortest Word Distance', () => {
  const dict = ['practice', 'makes', 'perfect', 'coding', 'makes'];
  it('ejemplo 1', () => expect(shortestDistance(dict, 'coding', 'practice')).toBe(3));
  it('ejemplo 2', () => expect(shortestDistance(dict, 'makes', 'coding')).toBe(1));
  it('dos palabras', () => expect(shortestDistance(['a', 'b'], 'b', 'a')).toBe(1));
  it('múltiples apariciones', () =>
    expect(shortestDistance(['a', 'c', 'c', 'b', 'c', 'a', 'b'], 'a', 'b')).toBe(1));
});
