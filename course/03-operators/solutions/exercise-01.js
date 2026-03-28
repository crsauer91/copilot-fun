// Module 03 — Exercise 01 Solution

const num1 = 24;
const num2 = 7;

console.log(`${num1} + ${num2} = ${num1 + num2}`);           // 31
console.log(`${num1} - ${num2} = ${num1 - num2}`);           // 17
console.log(`${num1} * ${num2} = ${num1 * num2}`);           // 168
console.log(`${num1} / ${num2} = ${(num1 / num2).toFixed(2)}`); // 3.43
console.log(`${num1} % ${num2} = ${num1 % num2}`);           // 3
console.log(`${num1} ** 2 = ${num1 ** 2}`);                  // 576

let result = 100;
result += num1;  // 124
result -= num2;  // 117
result *= 2;     // 234
console.log("Final result:", result);

function isEven(n) {
  return n % 2 === 0;
}

console.log(isEven(4));  // true
console.log(isEven(7));  // false
console.log(isEven(0));  // true

module.exports = { isEven };
