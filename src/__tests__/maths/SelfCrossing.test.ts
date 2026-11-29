import { isSelfCrossing } from '../../../ejercicios/1.9-maths/1.9.25-self-crossing/solution';

describe('335. Self Crossing', () => {
  it('ejemplo 1', () => expect(isSelfCrossing([2, 1, 1, 2])).toBe(true));
  it('ejemplo 2', () => expect(isSelfCrossing([1, 2, 3, 4])).toBe(false));
  it('ejemplo 3', () => expect(isSelfCrossing([1, 1, 1, 2, 1])).toBe(true));
  it('un solo movimiento', () => expect(isSelfCrossing([5])).toBe(false));
  it('cruce con el sexto segmento', () => expect(isSelfCrossing([1, 1, 2, 2, 1, 1])).toBe(true));
  it('espiral hacia adentro sin cruce', () => expect(isSelfCrossing([3, 3, 4, 2, 2])).toBe(false));
});
