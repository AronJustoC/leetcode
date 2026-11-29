import { canWinNim } from '../../../ejercicios/1.9-maths/1.9.28-nim-game/solution';

describe('292. Nim Game', () => {
  it('ejemplo 1', () => expect(canWinNim(4)).toBe(false));
  it('ejemplo 2', () => expect(canWinNim(1)).toBe(true));
  it('ejemplo 3', () => expect(canWinNim(2)).toBe(true));
  it('múltiplo de 4', () => expect(canWinNim(8)).toBe(false));
  it('máximo', () => expect(canWinNim(2147483647)).toBe(true));
});
