// Module 03 — Example: Comparison and Logical Operators
// Run with: node course/03-operators/examples/comparison.js

// ── Comparison ────────────────────────────────────────────────────────────────
console.log("--- Comparison ---");
console.log(5 > 3);    // true
console.log(5 < 3);    // false
console.log(5 >= 5);   // true
console.log(5 <= 4);   // false

// Strict equality (always prefer this)
console.log(5 === 5);  // true
console.log(5 === "5");// false — different types
console.log(5 !== "5");// true

// Loose equality (avoid — causes coercion surprises)
console.log(5 == "5"); // true — "5" coerced to 5
console.log(0 == false);// true — both falsy

// ── Logical ───────────────────────────────────────────────────────────────────
console.log("\n--- Logical ---");
console.log(true && true);   // true
console.log(true && false);  // false
console.log(false || true);  // true
console.log(false || false); // false
console.log(!true);          // false
console.log(!false);         // true

// Short-circuit evaluation
console.log("\n--- Short-circuit ---");
console.log("Alice" || "Bob");   // "Alice" — first truthy
console.log(null || "Bob");      // "Bob"   — second because first is falsy
console.log("Alice" && "Bob");   // "Bob"   — last truthy
console.log(null && "Bob");      // null    — short-circuits at null

// Nullish coalescing (??) — only null/undefined trigger the default
console.log("\n--- Nullish Coalescing ---");
console.log(null ?? "default");       // "default"
console.log(undefined ?? "default");  // "default"
console.log(0 ?? "default");          // 0 — 0 is NOT null/undefined
console.log("" ?? "default");         // "" — "" is NOT null/undefined
console.log(0 || "default");          // "default" — || treats 0 as falsy

// ── Ternary ────────────────────────────────────────────────────────────────────
console.log("\n--- Ternary ---");
const age = 20;
const status = age >= 18 ? "adult" : "minor";
console.log(status); // "adult"

// ── Optional Chaining ─────────────────────────────────────────────────────────
console.log("\n--- Optional Chaining ---");
const user = { profile: { name: "Alice" } };
console.log(user.profile?.name);      // "Alice"
console.log(user.address?.city);      // undefined (no error)
console.log(user.greet?.());          // undefined (no error)
