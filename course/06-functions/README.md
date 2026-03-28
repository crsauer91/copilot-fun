# Module 06: Functions

**Functions** are reusable blocks of code that perform a specific task. They're the foundation of modular, maintainable code.

## Why Functions?

```js
// Without functions — repetitive
console.log("Hello, Alice!");
console.log("Hello, Bob!");
console.log("Hello, Carol!");

// With functions — clean and reusable
function greet(name) {
  console.log(`Hello, ${name}!`);
}

greet("Alice");
greet("Bob");
greet("Carol");
```

## Function Declarations

```js
function add(a, b) {
  return a + b;
}

console.log(add(3, 4)); // 7
```

- The function **name** is `add`.
- `a` and `b` are **parameters** (placeholders).
- `3` and `4` are **arguments** (actual values passed in).
- `return` sends a value back to the caller.
- Function declarations are **hoisted** (can be called before they're defined).

## Function Expressions

Assign a function to a variable:

```js
const multiply = function (a, b) {
  return a * b;
};

console.log(multiply(3, 4)); // 12
```

Function expressions are **not hoisted** — they must be defined before use.

## Arrow Functions (ES6)

A shorter syntax for function expressions:

```js
// Full arrow function
const divide = (a, b) => {
  return a / b;
};

// Implicit return (single expression — no braces, no `return`)
const divide = (a, b) => a / b;

// Single parameter — parentheses optional
const double = n => n * 2;

// No parameters — empty parentheses required
const greet = () => console.log("Hello!");
```

### Arrow functions vs regular functions

The key difference is how they handle `this` (important for object methods and event handlers):

```js
const timer = {
  seconds: 0,
  start() {
    // Arrow function inherits `this` from surrounding scope
    setInterval(() => {
      this.seconds++;
    }, 1000);
  }
};
```

## Parameters

### Default Parameters (ES6)

```js
function greet(name = "stranger") {
  return `Hello, ${name}!`;
}

console.log(greet("Alice")); // "Hello, Alice!"
console.log(greet());        // "Hello, stranger!"
```

### Rest Parameters

Collect remaining arguments into an array:

```js
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum(1, 2, 3));       // 6
console.log(sum(1, 2, 3, 4, 5)); // 15
```

## Return Values

Functions return `undefined` by default if you don't use `return`:

```js
function sayHi() {
  console.log("Hi!"); // no return statement
}

const result = sayHi(); // prints "Hi!"
console.log(result);    // undefined
```

You can return any value — including objects, arrays, or other functions:

```js
function makeCounter() {
  let count = 0;
  return {
    increment() { count++; },
    decrement() { count--; },
    getCount() { return count; }
  };
}

const counter = makeCounter();
counter.increment();
counter.increment();
counter.increment();
console.log(counter.getCount()); // 3
```

## Scope

Variables declared inside a function are **local** (not accessible outside):

```js
function calculate() {
  const result = 42; // local scope
  console.log(result); // 42
}

calculate();
// console.log(result); // ❌ ReferenceError: result is not defined
```

### Closures

A function that "remembers" variables from its outer scope:

```js
function makeMultiplier(factor) {
  return (number) => number * factor; // `factor` is captured in closure
}

const triple = makeMultiplier(3);
const quintuple = makeMultiplier(5);

console.log(triple(4));     // 12
console.log(quintuple(4));  // 20
```

## Pure Functions

A **pure function** always returns the same output for the same input, and has no side effects:

```js
// ✅ Pure — no side effects, same input → same output
function add(a, b) {
  return a + b;
}

// ❌ Impure — modifies external state (side effect)
let total = 0;
function addToTotal(n) {
  total += n; // modifies variable outside the function
}
```

## Key Takeaways

- Functions are reusable, named blocks of code.
- Use arrow functions for concise callbacks.
- Default parameters prevent `undefined` bugs.
- Rest parameters (`...args`) collect multiple arguments.
- Closures let inner functions access outer variables.

## Examples

- `declarations.js`
- `arrow-functions.js`
- `closures.js`

## Exercises

1. `exercise-01.js` — Write helper functions (calculate area, convert units)
2. `exercise-02.js` — Create a closure-based counter
