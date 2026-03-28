// Module 06 — Example: Function Declarations and Expressions
// Run with: node course/06-functions/examples/declarations.js

// ── Function declaration (hoisted) ────────────────────────────────────────────
console.log(add(3, 4)); // ✅ Works before definition due to hoisting

function add(a, b) {
  return a + b;
}

// ── Function expression (not hoisted) ─────────────────────────────────────────
const subtract = function (a, b) {
  return a - b;
};
console.log(subtract(10, 4)); // 6

// ── Arrow functions ────────────────────────────────────────────────────────────
const multiply = (a, b) => a * b;              // implicit return
const square = n => n ** 2;                    // single param, no parens needed
const sayHello = () => console.log("Hello!"); // no params

console.log(multiply(3, 5)); // 15
console.log(square(4));      // 16
sayHello();                  // "Hello!"

// ── Default parameters ─────────────────────────────────────────────────────────
function greet(name = "stranger", punctuation = "!") {
  return `Hello, ${name}${punctuation}`;
}

console.log(greet("Alice"));      // "Hello, Alice!"
console.log(greet("Bob", "."));   // "Hello, Bob."
console.log(greet());             // "Hello, stranger!"

// ── Rest parameters ────────────────────────────────────────────────────────────
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum(1, 2, 3));          // 6
console.log(sum(1, 2, 3, 4, 5));    // 15

function logFirst(first, second, ...rest) {
  console.log("First:", first);
  console.log("Second:", second);
  console.log("Rest:", rest);
}
logFirst("a", "b", "c", "d", "e");

// ── Higher-order functions ─────────────────────────────────────────────────────
function applyOperation(a, b, operation) {
  return operation(a, b);
}

console.log(applyOperation(10, 3, add));       // 13
console.log(applyOperation(10, 3, subtract));  // 7
console.log(applyOperation(10, 3, multiply));  // 30
console.log(applyOperation(10, 3, (a, b) => a / b)); // 3.33...
