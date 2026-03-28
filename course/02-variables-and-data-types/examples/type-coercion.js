// Module 02 — Example: Type Coercion
// Run with: node course/02-variables-and-data-types/examples/type-coercion.js

// ── Implicit coercion (automatic) ─────────────────────────────────────────────
console.log("5" + 3);    // "53" — + with a string means concatenation
console.log("5" - 3);    // 2    — - only works for numbers, so "5" → 5
console.log("5" * "2");  // 10   — coerces both strings to numbers
console.log(true + 1);   // 2    — true coerces to 1
console.log(false + 1);  // 1    — false coerces to 0
console.log(null + 1);   // 1    — null coerces to 0
console.log(undefined + 1); // NaN — undefined coerces to NaN

// ── Loose vs strict equality ───────────────────────────────────────────────────
console.log(0 == false);     // true  (both coerce to 0)
console.log("" == false);    // true  (both coerce to 0)
console.log(null == undefined); // true (special case)
console.log(0 === false);    // false (different types)
console.log("" === false);   // false (different types)

// ── Explicit conversion ────────────────────────────────────────────────────────
// To number
console.log(Number("42"));       // 42
console.log(Number("3.14"));     // 3.14
console.log(Number(""));         // 0
console.log(Number("abc"));      // NaN
console.log(Number(true));       // 1
console.log(Number(false));      // 0
console.log(Number(null));       // 0
console.log(Number(undefined));  // NaN
console.log(parseInt("42px"));   // 42 (parses as far as it can)
console.log(parseFloat("3.14")); // 3.14

// To string
console.log(String(42));       // "42"
console.log(String(true));     // "true"
console.log(String(null));     // "null"
console.log((42).toString());  // "42"
console.log((255).toString(16)); // "ff" (hex)

// To boolean
console.log(Boolean(0));         // false
console.log(Boolean(""));        // false
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN));       // false
console.log(Boolean("0"));       // true  ← common surprise!
console.log(Boolean([]));        // true  ← common surprise!
console.log(Boolean({}));        // true  ← common surprise!
