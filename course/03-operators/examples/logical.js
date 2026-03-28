// Module 03 — Example: Logical Operators
// Run with: node course/03-operators/examples/logical.js

console.log("--- Logical Operators ---");
console.log(true && true);   // true
console.log(true && false);  // false
console.log(false || true);  // true
console.log(false || false); // false
console.log(!true);          // false
console.log(!false);         // true

console.log("\n--- Truthy/Falsy Values ---");
console.log(Boolean("hello")); // true
console.log(Boolean(""));      // false
console.log(Boolean(1));       // true
console.log(Boolean(0));       // false
console.log(Boolean(null));    // false
console.log(Boolean(undefined)); // false

console.log("\n--- Short-Circuit Evaluation ---");
console.log("Alice" || "Bob");  // "Alice" (first truthy)
console.log(null || "Bob");     // "Bob"
console.log("Alice" && "Bob");  // "Bob" (last truthy)
console.log(null && "Bob");     // null

console.log("\n--- Practical Defaults ---");
const userInput = "";
console.log(userInput || "Anonymous"); // "Anonymous" (empty string is falsy)

const score = 0;
console.log(score || 100); // 100 (0 is falsy)
console.log(score ?? 100); // 0 (nullish coalescing keeps 0)

console.log("\n--- Guard Pattern with && ---");
const user = { profile: { name: "Alice" } };
console.log(user && user.profile && user.profile.name); // "Alice"
