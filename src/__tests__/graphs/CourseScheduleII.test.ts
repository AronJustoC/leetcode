import { findOrder } from '../../../ejercicios/1.4-graphs/1.4.4-course-schedule-ii/solution';

/** Verifica que `order` sea un orden topológico válido. */
function isValidOrder(numCourses: number, prerequisites: number[][], order: number[]): boolean {
  if (order.length !== numCourses) return false;
  const pos = new Map<number, number>();
  order.forEach((c, i) => pos.set(c, i));
  if (pos.size !== numCourses) return false;
  return prerequisites.every(([a, b]) => (pos.get(b) as number) < (pos.get(a) as number));
}

describe('210. Course Schedule II', () => {
  it('Ejemplo 1', () => {
    expect(findOrder(2, [[1, 0]])).toEqual([0, 1]);
  });
  it('Ejemplo 2 (cualquier orden válido)', () => {
    const pre = [[1, 0], [2, 0], [3, 1], [3, 2]];
    expect(isValidOrder(4, pre, findOrder(4, pre))).toBe(true);
  });
  it('Ejemplo 3', () => {
    expect(findOrder(1, [])).toEqual([0]);
  });
  it('ciclo devuelve arreglo vacío', () => {
    expect(findOrder(2, [[1, 0], [0, 1]])).toEqual([]);
  });
  it('sin prerrequisitos devuelve todos los cursos', () => {
    expect([...findOrder(3, [])].sort((a, b) => a - b)).toEqual([0, 1, 2]);
  });
});
