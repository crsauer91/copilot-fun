# Module 05: Loops

**Loops** execute a block of code repeatedly. They're essential for processing collections, repeating tasks, and avoiding copy-pasting code.

## The `for` Loop

The most common loop — great when you know how many times to iterate:

```js
// Syntax: for (initializer; condition; update)
for (let i = 0; i < 5; i++) {
  console.log(i); // 0, 1, 2, 3, 4
}
```

### Iterating over an array by index

```js
const fruits = ["apple", "banana", "cherry"];

for (let i = 0; i < fruits.length; i++) {
  console.log(`${i}: ${fruits[i]}`);
}
// 0: apple
// 1: banana
// 2: cherry
```

### Counting down

```js
for (let i = 10; i >= 0; i--) {
  console.log(i);
}
console.log("Blast off! 🚀");
```

## The `while` Loop

Runs while a condition is `true` — best when you don't know the iteration count in advance:

```js
let attempts = 0;

while (attempts < 3) {
  console.log(`Attempt ${attempts + 1}`);
  attempts++;
}
```

> ⚠️ Make sure the condition eventually becomes `false` or you'll create an **infinite loop** that freezes your program!

## The `do...while` Loop

Like `while`, but **always executes at least once** before checking the condition:

```js
let input;

do {
  input = "yes"; // simulate getting user input
  console.log(`You entered: ${input}`);
} while (input !== "yes");
// Prints once then stops because the condition is false
```

## The `for...of` Loop (ES6)

Iterates over **iterable** values (arrays, strings, Sets, Maps):

```js
const colors = ["red", "green", "blue"];

for (const color of colors) {
  console.log(color);
}
// red, green, blue
```

### With strings

```js
for (const char of "hello") {
  console.log(char); // h, e, l, l, o
}
```

### Getting index with `entries()`

```js
const animals = ["cat", "dog", "bird"];

for (const [index, animal] of animals.entries()) {
  console.log(`${index}: ${animal}`);
}
// 0: cat
// 1: dog
// 2: bird
```

## The `for...in` Loop

Iterates over the **keys** of an object:

```js
const person = { name: "Alice", age: 30, city: "Paris" };

for (const key in person) {
  console.log(`${key}: ${person[key]}`);
}
// name: Alice
// age: 30
// city: Paris
```

> ⚠️ Don't use `for...in` on arrays — use `for...of` or `.forEach()` instead.

## `break` and `continue`

### `break` — exits the loop immediately

```js
for (let i = 0; i < 10; i++) {
  if (i === 5) break;
  console.log(i); // 0, 1, 2, 3, 4
}
```

### `continue` — skips the rest of the current iteration

```js
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) continue; // skip even numbers
  console.log(i); // 1, 3, 5, 7, 9
}
```

## Array Iteration Methods (Preview of Module 07)

Modern JavaScript often uses array methods instead of explicit loops:

```js
const numbers = [1, 2, 3, 4, 5];

// forEach — run a function for each element (no return value)
numbers.forEach(n => console.log(n * 2));

// map — transform each element, returns a new array
const doubled = numbers.map(n => n * 2); // [2, 4, 6, 8, 10]

// filter — keep elements matching a condition
const evens = numbers.filter(n => n % 2 === 0); // [2, 4]

// find — first element matching a condition
const firstBig = numbers.find(n => n > 3); // 4
```

## Choosing the Right Loop

| Use Case | Best Choice |
|----------|-------------|
| Known number of iterations | `for` |
| Iterate array values | `for...of` or `.forEach()` |
| Iterate object keys | `for...in` |
| Unknown iterations, may not run | `while` |
| Must run at least once | `do...while` |

## Key Takeaways

- `for` is best when you know iteration count.
- `for...of` is the cleanest way to loop over arrays.
- `for...in` loops over object keys.
- `break` exits, `continue` skips.
- Prefer array methods (`map`, `filter`, `forEach`) over loops when transforming data.

## Examples

- `for-loop.js`
- `while-loop.js`
- `for-of.js`
- `for-in.js`

## Exercises

1. `exercise-01.js` — Print multiplication table using a `for` loop
2. `exercise-02.js` — Iterate arrays and objects
