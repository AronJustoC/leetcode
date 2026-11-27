# 🎯 LeetCode Complete Solutions - TypeScript

Repositorio de soluciones completas de problemas LeetCode implementadas en **TypeScript** con tests, documentación y seguimiento de progreso por ejercicio.

## 📋 Contenido

Este repositorio cubre las siguientes categorías de problemas:

- **Linked Lists** (12 soluciones)
  - Linked List Cycle, Reverse, Delete Node, Merge Two Sorted Lists, etc.

- **Trees** (27 soluciones)
  - Preorder/Inorder/Postorder Traversal, BST Iterator, Balanced Binary Tree, etc.

- **Graphs** (5 soluciones)
  - Connected Components, Course Schedule, Graph Valid Tree, etc.

- **Arrays** (32 soluciones)
  - Two Sum, 3Sum, Rotate Array, Container With Most Water, etc.

- **Strings** (6 soluciones)
  - Valid Anagram, Valid Palindrome, Word Pattern, etc.

- **Heaps** (2 soluciones)
  - Merge K Sorted Lists, Kth Largest Element in Array

- **Bit Manipulation** (4 soluciones)
  - Sum of Two Integers, Single Number, etc.

- **Maths** (20 soluciones)
  - Reverse Integer, Palindrome Number, Power, etc.

- **Matrix** (6 soluciones)
  - Rotate Image, Set Matrix Zeroes, Search a 2D Matrix, etc.

- **Design** (1+ soluciones)
  - LRU Cache, etc.

## 🚀 Inicio Rápido

### Instalación

```bash
# Clonar o navegar al repositorio
cd ecoomerce-cultitenant

# Las dependencias ya están instaladas
npm install
```

### Compilar TypeScript

```bash
npm run build
```

### Ejecutar ejemplos

```bash
npm run dev
```

### Ejecutar tests

```bash
# Correr todos los tests
npm test

# Correr en modo watch (auto-actualizar)
npm run test:watch

# Ver cobertura de tests
npm run test:coverage
```

### Verificar tipos

```bash
npm run lint
```

## 📁 Estructura del Proyecto

```
src/
├── solutions/
│   ├── linkedLists/     # Soluciones de Linked Lists
│   ├── trees/          # Soluciones de Trees
│   ├── graphs/         # Soluciones de Graphs
│   ├── arrays/         # Soluciones de Arrays
│   ├── strings/        # Soluciones de Strings
│   ├── heaps/          # Soluciones de Heaps
│   ├── bitManipulation/# Soluciones de Bit Manipulation
│   ├── maths/          # Soluciones de Maths
│   ├── matrix/         # Soluciones de Matrix
│   └── design/         # Problemas de Design
├── dataStructures/     # Estructuras de datos base (LinkedList, TreeNode, etc.)
├── utils/              # Funciones utilitarias
├── __tests__/          # Tests (Jest)
└── index.ts           # Archivo principal
```

## 📊 Formato de Soluciones

Cada solución sigue este formato:

```typescript
/**
 * Problem: Nombre del Problema (LeetCode #ID)
 * 
 * Descripción del problema...
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function solutionName(...): ReturnType {
  // Solución optimizada
}
```

## 🧪 Escribir Tests

Ejemplo de test para una nueva solución:

```typescript
import { myFunction } from '../solutions/category/MyFunction';

describe('MyFunction', () => {
  it('should solve the problem', () => {
    expect(myFunction([1, 2, 3])).toEqual([3, 2, 1]);
  });
});
```

## 📈 Seguimiento de Progreso

### Checklist de Problemas

- [ ] Linked List Cycle
- [ ] Reverse Linked List
- [ ] Two Sum
- [ ] 3Sum
- ... (continúa con más)

### Commits por Ejercicio

Cada ejercicio completado debe tener su propio commit:

```bash
git add src/solutions/arrays/TwoSum.ts src/__tests__/TwoSum.test.ts
git commit -m "feat(arrays): add Two Sum solution with tests"
```

## 💡 Tips para Estudiar

1. **Comprende el problema** - Lee bien antes de codificar
2. **Escribe pseudocódigo** - Planifica tu solución
3. **Implementa en TypeScript** - Aprovecha el type safety
4. **Escribe tests** - Valida todos los casos de prueba
5. **Optimiza** - Mejora Time y Space Complexity
6. **Documenta** - Comenta la lógica importante

## 🔧 Configuración del Editor

### VSCode Recomendado

Extensiones útiles:
- TypeScript Vue Plugin
- Prettier - Code formatter
- ESLint

### Settings (`.vscode/settings.json`)

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

## 📚 Recursos

- [LeetCode](https://leetcode.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Jest Documentation](https://jestjs.io)

## 📝 Notas Importantes

- Todos los problemas están documentados con:
  - Descripción del problema
  - Time Complexity
  - Space Complexity
  - Múltiples enfoques cuando aplique

- El tipo strict de TypeScript ayuda a prevenir errores

- Cada solución tiene al menos un test case

## 🎓 Objetivos de Aprendizaje

Este repositorio te ayudará a:
- ✅ Dominar estructuras de datos en TypeScript
- ✅ Entender y mejorar Time/Space Complexity
- ✅ Prepararte para entrevistas técnicas
- ✅ Escribir código limpio y type-safe
- ✅ Implementar tests de calidad

---

**¡Feliz codificación!** 🚀

Haz commits frecuentes para trackear tu progreso en cada ejercicio.
