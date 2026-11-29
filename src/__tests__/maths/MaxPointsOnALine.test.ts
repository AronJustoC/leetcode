import { maxPoints } from '../../../ejercicios/1.9-maths/1.9.15-max-points-on-a-line/solution';

describe('149. Max Points on a Line', () => {
  it('ejemplo 1', () => expect(maxPoints([[1, 1], [2, 2], [3, 3]])).toBe(3));
  it('ejemplo 2', () =>
    expect(maxPoints([[1, 1], [3, 2], [5, 3], [4, 1], [2, 3], [1, 4]])).toBe(4));
  it('un solo punto', () => expect(maxPoints([[0, 0]])).toBe(1));
  it('línea vertical', () => expect(maxPoints([[2, 1], [2, 5], [2, -3], [1, 1]])).toBe(3));
  it('línea horizontal', () => expect(maxPoints([[0, 4], [3, 4], [-7, 4], [1, 2]])).toBe(3));
});
