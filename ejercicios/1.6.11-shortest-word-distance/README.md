# 1.6.11. Shortest Word Distance

**Sección:** Arrays  
**LeetCode:** [#243](https://leetcode.com/problems/shortest-word-distance/)  
**Código:** [solution.ts](solution.ts)

## Enunciado

243. Shortest Word Distance
Dificultad: Easy

Dado un arreglo de cadenas `wordsDict` y dos cadenas diferentes que ya existen
en el arreglo, `word1` y `word2`, devuelve la distancia más corta entre estas
dos palabras en la lista.

Ejemplo 1:
  Input: wordsDict = ["practice", "makes", "perfect", "coding", "makes"],
         word1 = "coding", word2 = "practice"
  Output: 3

Ejemplo 2:
  Input: wordsDict = ["practice", "makes", "perfect", "coding", "makes"],
         word1 = "makes", word2 = "coding"
  Output: 1

Restricciones:
  - 2 <= wordsDict.length <= 3 * 10^4
  - 1 <= wordsDict[i].length <= 10
  - wordsDict[i] consiste en letras minúsculas del inglés.
  - word1 y word2 están en wordsDict.
  - word1 != word2

## Estructuras y funciones usadas

Ninguna. Solo tipos nativos.

## Enfoque

Un recorrido guardando el último índice de cada palabra y la menor distancia.

## Complejidad

O(n) tiempo, O(1) espacio
