// Module 03 — Exercise 01
// Task: Build a simple calculator using arithmetic and assignment operators.

// TODO: Given these two numbers:
const num1 = 24;
const num2 = 7;

// TODO: Calculate and log the result of each operation:
// 1. Addition
console.log(num1 + num2);
// 2. Subtraction
console.log(num1 - num2);
// 3. Multiplication
console.log(num1 * num2);
// 4. Division (use toFixed(2) to round to 2 decimal places)
console.log toFixed(2)(num1 / num2);
// 5. Remainder (modulo)
console.log(num1 % num2);
// 6. Power (num1 to the power of 2)
console.log(num1 ** 2)

// TODO: Start with `let result = 100`, then use assignment operators (+=, -=, *=)
// to arrive at the result: start with 100, add num1, subtract num2, multiply by 2
// Log the final result.
let result = 100
console.log(result + num1 - num2 * 2)

// TODO: Write a function `isEven(n)` that returns true if n is even, false otherwise.
// (Hint: use the modulo operator)
function isEven(n) {
  // TODO: implement
  return n % 2 === 0;
}

// TODO: Test isEven with several numbers
console.log(isEven(4));  // should be true
console.log(isEven(7));  // should be false
console.log(isEven(0));  // should be true

module.exports = { isEven };
