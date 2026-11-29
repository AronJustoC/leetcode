import { canFinish } from '../../../ejercicios/1.4-graphs/1.4.2-course-schedule/solution';

describe('207. Course Schedule', () => {
  it('Ejemplo 1', () => {
    expect(canFinish(2, [[1, 0]])).toBe(true);
  });
  it('Ejemplo 2', () => {
    expect(canFinish(2, [[1, 0], [0, 1]])).toBe(false);
  });
  it('sin prerrequisitos', () => {
    expect(canFinish(3, [])).toBe(true);
  });
  it('ciclo largo', () => {
    expect(canFinish(4, [[1, 0], [2, 1], [3, 2], [0, 3]])).toBe(false);
  });
  it('dependencias en forma de diamante', () => {
    expect(canFinish(4, [[1, 0], [2, 0], [3, 1], [3, 2]])).toBe(true);
  });
});
