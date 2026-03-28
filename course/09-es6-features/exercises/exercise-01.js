// Module 09 — Exercise 01
// Task: Refactor old-style JavaScript to use modern ES6+ features.

// ── Part 1: Refactor to use template literals ──────────────────────────────────
// OLD:
function greetOld(name, age) {
  return "Hello, " + name + "! You are " + age + " years old.";
}

// TODO: Rewrite greetOld using a template literal
function greet(name, age) {
  // TODO: implement with template literal
}

// ── Part 2: Refactor to use destructuring ──────────────────────────────────────
// OLD:
function displayUserOld(user) {
  const name = user.name;
  const age = user.age;
  const city = user.address.city;
  return name + " (" + age + ") from " + city;
}

// TODO: Rewrite using object destructuring (including nested)
function displayUser(user) {
  // TODO: implement with destructuring
}

// ── Part 3: Refactor to use spread/rest ───────────────────────────────────────
// OLD:
function mergeArraysOld(a, b) {
  return a.concat(b);
}

// TODO: Rewrite using spread operator
function mergeArrays(a, b) {
  // TODO: implement with spread
}

// ── Part 4: Refactor to use arrow functions and default params ─────────────────
// OLD:
function powerOld(base, exponent) {
  if (exponent === undefined) exponent = 2;
  return Math.pow(base, exponent);
}

// TODO: Rewrite as an arrow function with a default parameter
const power = function (base, exponent) {
  // TODO: convert to arrow function with default param
};

// Tests
const user = { name: "Alice", age: 30, address: { city: "Paris" } };
console.log(greet("Bob", 25));           // "Hello, Bob! You are 25 years old."
console.log(displayUser(user));           // "Alice (30) from Paris"
console.log(mergeArrays([1, 2], [3, 4]));// [1, 2, 3, 4]
console.log(power(3));                   // 9
console.log(power(2, 10));               // 1024

module.exports = { greet, displayUser, mergeArrays, power };
