import { twoSum } from '../ejercicios/1.6-arrays/1.6.8-two-sum/solution';
import { reverseList } from '../ejercicios/1.2-linkedLists/1.2.2-reverse-linked-list/solution';
import { LinkedList } from './dataStructures/LinkedList';

console.log('🎯 LeetCode Solutions in TypeScript\n');

// Example 1: Two Sum
console.log('1️⃣ Two Sum:');
const result = twoSum([2, 7, 11, 15], 9);
console.log(`   Input: [2, 7, 11, 15], target = 9`);
console.log(`   Output: [${result}]\n`);

// Example 2: Reverse Linked List
console.log('2️⃣ Reverse Linked List:');
const list = new LinkedList();
[1, 2, 3, 4, 5].forEach(val => list.append(val));
console.log(`   Original: [${list.toArray().join(', ')}]`);
const reversed = reverseList(list.head);
console.log(`   Reversed: [${LinkedList.prototype.toArray.call({ head: reversed }).join(', ')}]\n`);

console.log('✅ Ready to solve more problems!');
console.log('Run: npm test     - to run all tests');
console.log('Run: npm run dev  - to run this file');
