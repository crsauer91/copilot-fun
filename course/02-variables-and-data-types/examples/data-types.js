// Module 02 — Example: Data Types
// Run with: node course/02-variables-and-data-types/examples/data-types.js

// ── String ────────────────────────────────────────────────────────────────────
const greeting = "Hello, World!";
const singleQuotes = 'Also a string';
const template = `Template literal: ${1 + 1}`;

console.log(typeof greeting);        // "string"
console.log(greeting.length);        // 13
console.log(greeting.toUpperCase()); // "HELLO, WORLD!"
console.log(greeting.includes("World")); // true

// ── Number ────────────────────────────────────────────────────────────────────
const integer = 42;
const decimal = 3.14;
const negative = -100;

console.log(typeof integer); // "number"
console.log(Number.isInteger(integer)); // true
console.log(Number.isInteger(decimal)); // false
console.log(Number.isFinite(Infinity)); // false
console.log(Number.isNaN(NaN));         // true
console.log(Number.isNaN(42));          // false

// ── Boolean ───────────────────────────────────────────────────────────────────
const isActive = true;
const hasError = false;
console.log(typeof isActive); // "boolean"
console.log(!isActive);       // false
console.log(!hasError);       // true

// ── null ──────────────────────────────────────────────────────────────────────
const emptyValue = null;
console.log(emptyValue);         // null
console.log(typeof emptyValue);  // "object" (historical bug — not a real object!)
console.log(emptyValue === null); // true — check with === null

// ── undefined ─────────────────────────────────────────────────────────────────
let notAssigned;
console.log(notAssigned);         // undefined
console.log(typeof notAssigned);  // "undefined"

function noReturn() {}
console.log(noReturn());           // undefined

// ── Symbol ────────────────────────────────────────────────────────────────────
const id1 = Symbol("id");
const id2 = Symbol("id");
console.log(id1 === id2);  // false — every Symbol is unique
console.log(typeof id1);   // "symbol"

// ── BigInt ────────────────────────────────────────────────────────────────────
const bigNumber = 9007199254740991n; // n suffix
console.log(typeof bigNumber);       // "bigint"
console.log(bigNumber + 1n);         // 9007199254740992n

// ── Object ────────────────────────────────────────────────────────────────────
const person = { name: "Alice", age: 30 };
const colors = ["red", "green", "blue"];
console.log(typeof person); // "object"
console.log(typeof colors); // "object" (arrays are objects!)
console.log(Array.isArray(colors)); // true — use this to check for arrays
