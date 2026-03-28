// Module 06 — Exercise 01 Solution

function circleArea(radius) {
  return parseFloat((Math.PI * radius ** 2).toFixed(2));
}

function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

function repeat(str, times = 3) {
  return Array.from({ length: times }, () => str).join(" ");
}

function makeAdder(n) {
  return (x) => x + n;
}

console.log(circleArea(5));             // 78.54
console.log(celsiusToFahrenheit(100));  // 212
console.log(celsiusToFahrenheit(0));    // 32
console.log(repeat("hello", 2));        // "hello hello"
console.log(repeat("hi"));             // "hi hi hi"

const add10 = makeAdder(10);
console.log(add10(5));  // 15
console.log(add10(20)); // 30

module.exports = { circleArea, celsiusToFahrenheit, repeat, makeAdder };
