// Module 09 — Exercise 01 Solution

function greet(name, age) {
  return `Hello, ${name}! You are ${age} years old.`;
}

function displayUser(user) {
  const { name, age, address: { city } } = user;
  return `${name} (${age}) from ${city}`;
}

function mergeArrays(a, b) {
  return [...a, ...b];
}

const power = (base, exponent = 2) => base ** exponent;

const user = { name: "Alice", age: 30, address: { city: "Paris" } };
console.log(greet("Bob", 25));
console.log(displayUser(user));
console.log(mergeArrays([1, 2], [3, 4]));
console.log(power(3));
console.log(power(2, 10));

module.exports = { greet, displayUser, mergeArrays, power };
