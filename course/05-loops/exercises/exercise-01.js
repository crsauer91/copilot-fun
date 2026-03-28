// Module 05 — Exercise 01
// Task: Use loops to solve these problems.

// TODO: Implement `multiplicationTable(n)` that returns a string of the
// multiplication table for n from 1 to 10.
// Example: multiplicationTable(3) returns:
// "3 x 1 = 3\n3 x 2 = 6\n..."
function multiplicationTable(n) {
  // TODO: use a for loop
  let result = "";
  // ...
  return result.trim();
}

// TODO: Implement `sumTo(n)` that returns the sum of all integers from 1 to n.
// Example: sumTo(5) → 15 (1+2+3+4+5)
function sumTo(n) {
  // TODO: use a while loop
}

// TODO: Implement `countVowels(str)` that counts the number of vowels (a,e,i,o,u)
// in a string (case-insensitive).
// Example: countVowels("Hello World") → 3
function countVowels(str) {
  // TODO: use for...of
}

// TODO: Implement `objectToArray(obj)` that converts an object's key-value pairs
// to an array of strings in the format "key: value".
// Example: objectToArray({ a: 1, b: 2 }) → ["a: 1", "b: 2"]
function objectToArray(obj) {
  // TODO: use for...in
}

// Test
console.log(multiplicationTable(4));
console.log(sumTo(10));           // 55
console.log(countVowels("JavaScript")); // 3
console.log(objectToArray({ name: "Alice", age: 30 }));

module.exports = { multiplicationTable, sumTo, countVowels, objectToArray };
