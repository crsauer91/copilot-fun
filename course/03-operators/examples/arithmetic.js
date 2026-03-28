// Module 03 — Example: Arithmetic Operators
// Run with: node course/03-operators/examples/arithmetic.js

const a = 17;
const b = 5;

console.log(`${a} + ${b} = ${a + b}`);   // 22
console.log(`${a} - ${b} = ${a - b}`);   // 12
console.log(`${a} * ${b} = ${a * b}`);   // 85
console.log(`${a} / ${b} = ${a / b}`);   // 3.4
console.log(`${a} % ${b} = ${a % b}`);   // 2  (remainder)
console.log(`${a} ** ${b} = ${a ** b}`); // 1419857 (17^5)

// Increment / decrement
let count = 0;
console.log(count++); // 0 — post-increment returns THEN increments
console.log(count);   // 1
console.log(++count); // 2 — pre-increment increments THEN returns
console.log(count--); // 2 — post-decrement returns THEN decrements
console.log(count);   // 1

// Integer division and rounding
console.log(Math.floor(17 / 5)); // 3
console.log(Math.ceil(17 / 5));  // 4
console.log(Math.round(17 / 5)); // 3
console.log(Math.trunc(17 / 5)); // 3

// Math utilities
console.log(Math.abs(-42));         // 42
console.log(Math.max(1, 5, 3, 7));  // 7
console.log(Math.min(1, 5, 3, 7));  // 1
console.log(Math.sqrt(16));         // 4
console.log(Math.pow(2, 10));       // 1024
console.log(Math.random());         // random float [0, 1)

// Random integer in range [min, max]
const min = 1, max = 10;
const randomInt = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(`Random 1-10: ${randomInt}`);
