// Module 02 — Example: Variables
// Run with: node course/02-variables-and-data-types/examples/variables.js

// ── const ─────────────────────────────────────────────────────────────────────
const PI = 3.14159;
const appName = "JavaScript Course";
console.log(PI, appName);

// const prevents reassignment
// PI = 3; // ❌ TypeError: Assignment to constant variable.

// ── let ───────────────────────────────────────────────────────────────────────
let score = 0;
console.log("Initial score:", score); // 0
score = 10;
console.log("Updated score:", score); // 10

// ── var (avoid) ───────────────────────────────────────────────────────────────
// var is function-scoped and hoisted — causes confusing bugs
var legacyVar = "old style";
console.log(legacyVar);

// Hoisting demonstration
console.log(hoisted); // undefined — hoisted but not yet assigned
var hoisted = "value";
// console.log(notHoisted); // ❌ ReferenceError — let/const are not usable before declaration
// let notHoisted = "value";

// ── Block scope ────────────────────────────────────────────────────────────────
{
  let blockScoped = "only inside this block";
  var functionScoped = "visible outside the block";
  console.log(blockScoped); // ✅
}
// console.log(blockScoped); // ❌ ReferenceError
console.log(functionScoped); // ✅ (var leaks out)
