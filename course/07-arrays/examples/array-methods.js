// Module 07 — Example: Array Methods
// Run with: node course/07-arrays/examples/array-methods.js

const numbers = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3];

// ── map ────────────────────────────────────────────────────────────────────────
const squared = numbers.map(n => n ** 2);
console.log("Squared:", squared);

// ── filter ─────────────────────────────────────────────────────────────────────
const unique = [...new Set(numbers)]; // remove duplicates first
const greaterThan4 = unique.filter(n => n > 4);
console.log("Greater than 4:", greaterThan4);

// ── reduce ─────────────────────────────────────────────────────────────────────
const sum = numbers.reduce((total, n) => total + n, 0);
console.log("Sum:", sum);

const max = numbers.reduce((maxVal, n) => Math.max(maxVal, n), -Infinity);
console.log("Max:", max);

// ── sort ────────────────────────────────────────────────────────────────────────
const sorted = [...numbers].sort((a, b) => a - b); // copy first!
console.log("Sorted:", sorted);

// Sorting objects
const people = [
  { name: "Charlie", age: 30 },
  { name: "Alice",   age: 25 },
  { name: "Bob",     age: 28 },
];
const byAge = [...people].sort((a, b) => a.age - b.age);
const byName = [...people].sort((a, b) => a.name.localeCompare(b.name));
console.log("By age:", byAge.map(p => p.name));
console.log("By name:", byName.map(p => p.name));

// ── find / findIndex ──────────────────────────────────────────────────────────
const firstOver5 = numbers.find(n => n > 5);
const firstOver5Idx = numbers.findIndex(n => n > 5);
console.log(`First > 5: ${firstOver5} at index ${firstOver5Idx}`);

// ── some / every ──────────────────────────────────────────────────────────────
console.log("Any > 8?", numbers.some(n => n > 8));     // true
console.log("All > 0?", numbers.every(n => n > 0));    // true
console.log("All > 5?", numbers.every(n => n > 5));    // false

// ── flat / flatMap ────────────────────────────────────────────────────────────
const nested = [[1, 2], [3, 4], [5, 6]];
console.log("Flat:", nested.flat());

const sentences = ["Hello World", "Good Morning"];
const words = sentences.flatMap(s => s.split(" "));
console.log("Words:", words);

// ── Chaining ──────────────────────────────────────────────────────────────────
const result = numbers
  .filter(n => n > 3)        // keep numbers > 3
  .map(n => n * 10)          // multiply by 10
  .sort((a, b) => a - b);    // sort ascending

console.log("Chained result:", result);
