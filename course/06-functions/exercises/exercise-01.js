// Module 06 — Exercise 01
// Task: Write several utility functions.

// TODO: Implement `circleArea(radius)` — returns the area of a circle (π × r²)
// Use Math.PI for π. Round to 2 decimal places.
function circleArea(radius) {
  // TODO: implement
}

// TODO: Implement `celsiusToFahrenheit(celsius)` — converts Celsius to Fahrenheit
// Formula: (C × 9/5) + 32
function celsiusToFahrenheit(celsius) {
  // TODO: implement
}

// TODO: Implement `repeat(str, times)` — returns the string repeated `times` times
// separated by a space. Default `times` to 3.
// Example: repeat("hello", 2) → "hello hello"
// Example: repeat("hi") → "hi hi hi"
function repeat(str, times) {
  // TODO: implement with a default parameter
}

// TODO: Implement `makeAdder(n)` — returns a new function that adds `n` to its argument.
// This uses a closure!
// Example: const add5 = makeAdder(5); add5(3) → 8
function makeAdder(n) {
  // TODO: implement using closure
}

// Tests
console.log(circleArea(5));              // 78.54
console.log(celsiusToFahrenheit(100));   // 212
console.log(celsiusToFahrenheit(0));     // 32
console.log(repeat("hello", 2));         // "hello hello"
console.log(repeat("hi"));              // "hi hi hi"

const add10 = makeAdder(10);
console.log(add10(5));   // 15
console.log(add10(20));  // 30

module.exports = { circleArea, celsiusToFahrenheit, repeat, makeAdder };
