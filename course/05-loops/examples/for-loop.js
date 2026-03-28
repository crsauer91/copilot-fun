// Module 05 — Example: For Loop
// Run with: node course/05-loops/examples/for-loop.js

// ── Basic for loop ────────────────────────────────────────────────────────────
console.log("Counting up:");
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

console.log("\nCounting down:");
for (let i = 5; i >= 1; i--) {
  console.log(i);
}

// ── Iterating an array ────────────────────────────────────────────────────────
const fruits = ["apple", "banana", "cherry", "date"];
console.log("\nFruits:");
for (let i = 0; i < fruits.length; i++) {
  console.log(`  [${i}] ${fruits[i]}`);
}

// ── Nested loops — multiplication table ───────────────────────────────────────
console.log("\nMultiplication table (1–5):");
for (let i = 1; i <= 5; i++) {
  const row = [];
  for (let j = 1; j <= 5; j++) {
    row.push(String(i * j).padStart(3));
  }
  console.log(row.join(""));
}

// ── break and continue ────────────────────────────────────────────────────────
console.log("\nFirst 5 odd numbers:");
let count = 0;
for (let i = 1; ; i++) {     // infinite loop, broken by break
  if (i % 2 === 0) continue; // skip even numbers
  console.log(i);
  count++;
  if (count === 5) break;    // stop after 5 odd numbers
}
