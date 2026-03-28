// Module 07 — Example: Array Destructuring
// Run with: node course/07-arrays/examples/array-destructuring.js

// ── Basic destructuring ───────────────────────────────────────────────────────
const [first, second, third] = ["red", "green", "blue"];
console.log(first, second, third); // red green blue

// ── Skip elements ─────────────────────────────────────────────────────────────
const [,, blue, , purple = "violet"] = ["red", "green", "blue", "yellow"];
console.log(blue);   // blue
console.log(purple); // violet (default — 5th element doesn't exist)

// ── Rest element ──────────────────────────────────────────────────────────────
const [head, ...tail] = [1, 2, 3, 4, 5];
console.log("Head:", head); // 1
console.log("Tail:", tail); // [2, 3, 4, 5]

// ── Swap variables ────────────────────────────────────────────────────────────
let a = "hello";
let b = "world";
[a, b] = [b, a];
console.log(a, b); // world hello

// ── Return multiple values from a function ────────────────────────────────────
function minMax(arr) {
  const sorted = [...arr].sort((x, y) => x - y);
  return [sorted[0], sorted[sorted.length - 1]];
}

const [min, max] = minMax([3, 1, 4, 1, 5, 9, 2, 6]);
console.log(`Min: ${min}, Max: ${max}`); // Min: 1, Max: 9

// ── Nested array destructuring ────────────────────────────────────────────────
const matrix = [[1, 2], [3, 4], [5, 6]];
const [[r1c1, r1c2], [r2c1]] = matrix;
console.log(r1c1, r1c2, r2c1); // 1 2 3

// ── Destructuring in for...of ─────────────────────────────────────────────────
const coordinates = [[0, 0], [1, 2], [3, 4]];
for (const [x, y] of coordinates) {
  console.log(`(${x}, ${y})`);
}
