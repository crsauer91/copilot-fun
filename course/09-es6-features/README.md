# Module 09: ES6+ Features

**ES6** (ECMAScript 2015) was a massive update to JavaScript. This module covers the most impactful modern features you'll use every day.

## Template Literals

Backtick strings that support embedded expressions and multi-line text:

```js
const name = "Alice";
const age = 30;

// String interpolation
console.log(`Hello, ${name}! You are ${age} years old.`);

// Multi-line strings
const html = `
  <div>
    <h1>${name}</h1>
    <p>Age: ${age}</p>
  </div>
`;

// Expressions inside ${}
console.log(`2 + 2 = ${2 + 2}`);
console.log(`${name.toUpperCase()} is ${age >= 18 ? "an adult" : "a minor"}`);
```

## Destructuring

### Array Destructuring

```js
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log(first);  // 1
console.log(rest);   // [3, 4, 5]

// Swap variables
let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b); // 2, 1
```

### Object Destructuring

```js
const { name, age, city = "Unknown" } = { name: "Alice", age: 30 };
console.log(name); // "Alice"
console.log(city); // "Unknown" (default)

// Rename
const { name: firstName } = { name: "Alice" };
console.log(firstName); // "Alice"

// Nested
const { address: { city: town } } = { address: { city: "Paris" } };
console.log(town); // "Paris"
```

## Spread and Rest Operators

The `...` syntax is used for both spread and rest, depending on context.

### Spread — expands an iterable

```js
// Arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2]; // [1, 2, 3, 4, 5, 6]

// Objects
const defaults = { color: "blue", size: "M" };
const custom = { ...defaults, color: "red" }; // { color: "red", size: "M" }

// Function arguments
function sum(a, b, c) { return a + b + c; }
const nums = [1, 2, 3];
console.log(sum(...nums)); // 6
```

### Rest — collects remaining values

```js
// Function parameters
function first(a, b, ...others) {
  console.log(a, b, others);
}
first(1, 2, 3, 4, 5); // 1 2 [3, 4, 5]

// Destructuring
const [head, ...tail] = [1, 2, 3, 4];
console.log(head); // 1
console.log(tail); // [2, 3, 4]
```

## Default Parameters

```js
function greet(name = "stranger", greeting = "Hello") {
  return `${greeting}, ${name}!`;
}

console.log(greet("Alice"));          // "Hello, Alice!"
console.log(greet("Bob", "Hi"));      // "Hi, Bob!"
console.log(greet());                 // "Hello, stranger!"
console.log(greet(undefined, "Hey")); // "Hey, stranger!" (undefined triggers default)
```

## Arrow Functions

See Module 06 for full coverage. Key points:

```js
// Concise syntax
const double = n => n * 2;
const add = (a, b) => a + b;

// Implicit object return (wrap in parentheses)
const makeObj = (x, y) => ({ x, y });
console.log(makeObj(1, 2)); // { x: 1, y: 2 }

// Lexical `this` — inherits from enclosing scope
class Timer {
  constructor() {
    this.seconds = 0;
  }
  start() {
    setInterval(() => { this.seconds++; }, 1000);
  }
}
```

## Enhanced Object Literals

```js
const name = "Alice";
const age = 30;

const person = {
  name,        // shorthand: name: name
  age,         // shorthand: age: age
  greet() {    // method shorthand
    return `Hi, I'm ${this.name}`;
  },
  ["key_" + 1]: "computed property" // computed key
};
```

## Classes (ES6)

Classes are syntactic sugar over JavaScript's prototype-based inheritance:

```js
class Animal {
  constructor(name, sound) {
    this.name = name;
    this.sound = sound;
  }

  speak() {
    return `${this.name} says ${this.sound}!`;
  }

  // Static method — called on the class, not instances
  static create(name, sound) {
    return new Animal(name, sound);
  }
}

class Dog extends Animal {
  constructor(name) {
    super(name, "Woof"); // call parent constructor
  }

  fetch(item) {
    return `${this.name} fetches the ${item}!`;
  }
}

const dog = new Dog("Rex");
console.log(dog.speak());        // "Rex says Woof!"
console.log(dog.fetch("ball"));  // "Rex fetches the ball!"
```

## Modules (ES6)

Split code into reusable files:

```js
// math.js — named exports
export function add(a, b) { return a + b; }
export function subtract(a, b) { return a - b; }
export const PI = 3.14159;

// main.js — named imports
import { add, subtract, PI } from "./math.js";

// Default export/import
// utils.js
export default function log(msg) { console.log(msg); }

// main.js
import log from "./utils.js";

// Rename on import
import { add as addNumbers } from "./math.js";

// Import everything as namespace
import * as Math from "./math.js";
console.log(Math.add(1, 2)); // 3
```

> In Node.js, add `"type": "module"` to `package.json` or use `.mjs` extension.

## Optional Chaining `?.` and Nullish Coalescing `??`

```js
const user = {
  profile: {
    address: null
  }
};

// Without optional chaining — crashes
// console.log(user.profile.address.city); // TypeError

// With optional chaining
console.log(user.profile?.address?.city); // undefined (no crash)
console.log(user.getAge?.());             // undefined (safe method call)
console.log(user.scores?.[0]);            // undefined (safe index access)

// Nullish coalescing
const port = process.env.PORT ?? 3000;
const username = user.name ?? "Anonymous";
```

## `for...of` and Iterators

```js
// Iterable types: arrays, strings, Sets, Maps, generators
for (const char of "hello") {
  console.log(char); // h, e, l, l, o
}

const map = new Map([["a", 1], ["b", 2]]);
for (const [key, value] of map) {
  console.log(key, value);
}
```

## `Promise` and `async`/`await` (Preview of Module 10)

```js
// async functions always return a Promise
async function fetchData() {
  const data = await someAsyncOperation();
  return data;
}
```

## Key Takeaways

- Template literals make string formatting clean and readable.
- Destructuring reduces boilerplate when extracting values.
- Spread/rest are versatile — use `...` for both.
- Classes provide familiar OOP syntax.
- `?.` and `??` prevent crashes and provide safe defaults.

## Examples

- `template-literals.js`
- `destructuring.js`
- `classes.js`
- `modules/`

## Exercises

1. `exercise-01.js` — Refactor old-style code using ES6+ features
2. `exercise-02.js` — Build a class hierarchy
