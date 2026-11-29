import { countComponents } from '../../../ejercicios/1.4-graphs/1.4.1-number-of-connected-components-in-an-undirected-graph/solution';

describe('323. Number of Connected Components in an Undirected Graph', () => {
  it('Ejemplo 1', () => {
    expect(countComponents(5, [[0, 1], [1, 2], [3, 4]])).toBe(2);
  });
  it('Ejemplo 2', () => {
    expect(countComponents(5, [[0, 1], [1, 2], [2, 3], [3, 4]])).toBe(1);
  });
  it('un solo nodo sin aristas', () => {
    expect(countComponents(1, [])).toBe(1);
  });
  it('todos los nodos aislados', () => {
    expect(countComponents(4, [])).toBe(4);
  });
  it('grafo con ciclo', () => {
    expect(countComponents(4, [[0, 1], [1, 2], [2, 0]])).toBe(2);
  });
});
