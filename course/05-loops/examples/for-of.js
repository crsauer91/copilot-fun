// Module 05 — Example: for...of and for...in
// Run with: node course/05-loops/examples/for-of.js

// ── for...of — iterating over arrays ──────────────────────────────────────────
const colors = ["red", "green", "blue"];

console.log("Colors:");
for (const color of colors) {
  console.log(`  ${color}`);
}

// With index using entries()
console.log("\nColors with index:");
for (const [i, color] of colors.entries()) {
  console.log(`  ${i}: ${color}`);
}

// ── for...of — iterating over strings ─────────────────────────────────────────
console.log("\nLetters in 'hello':");
for (const char of "hello") {
  process.stdout.write(char + " ");
}
console.log();

// ── for...in — iterating over object keys ─────────────────────────────────────
const person = {
  name: "Alice",
  age: 30,
  city: "Paris",
  job: "Engineer"
};

console.log("\nPerson properties:");
for (const key in person) {
  console.log(`  ${key}: ${person[key]}`);
}

// ── while loop ─────────────────────────────────────────────────────────────────
console.log("\nwhile loop — Fibonacci sequence (first 10):");
let a = 0, b = 1;
let iterations = 0;
while (iterations < 10) {
  process.stdout.write(a + " ");
  [a, b] = [b, a + b];
  iterations++;
}
console.log();

// ── do...while loop ────────────────────────────────────────────────────────────
console.log("\ndo...while — always runs at least once:");
let attempts = 3;
do {
  console.log(`  Attempts remaining: ${attempts}`);
  attempts--;
} while (attempts > 0);
console.log("  Done!");
