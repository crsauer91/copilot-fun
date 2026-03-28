# Module 02: Variables and Data Types

## What Is a Variable?

A **variable** is a named container for storing data. Think of it as a labelled box you can put values in, take them out, and change them.

```js
let age = 25;       // box labelled "age" containing the number 25
let name = "Alice"; // box labelled "name" containing the string "Alice"
```

## Declaring Variables: `var`, `let`, and `const`

JavaScript has three ways to declare a variable:

### `let` — the modern default choice
```js
let score = 0;
score = 10; // can be reassigned
```

### `const` — for values that never change
```js
const PI = 3.14159;
// PI = 3; // ❌ TypeError: Assignment to constant variable
```

### `var` — the old way (avoid in modern code)
```js
var message = "hello"; // function-scoped, hoisted — causes confusion
```

> **Rule of thumb:** Use `const` by default. Use `let` when you need to reassign. Avoid `var`.

| Feature | `var` | `let` | `const` |
|---------|-------|-------|---------|
| Scope | Function | Block | Block |
| Hoisting | Yes (undefined) | Yes (TDZ) | Yes (TDZ) |
| Reassignable | ✅ | ✅ | ❌ |
| Redeclarable | ✅ | ❌ | ❌ |

## JavaScript Data Types

JavaScript has **8 data types**, split into primitives and objects.

### Primitive Types

#### 1. `string` — text
```js
const greeting = "Hello, World!";
const name = 'Alice';          // single quotes are fine too
const template = `Hi, ${name}`; // template literal (ES6)

console.log(typeof greeting); // "string"
console.log(greeting.length); // 13
```

#### 2. `number` — integers and decimals
```js
const age = 30;
const price = 9.99;
const negative = -42;
const big = 1_000_000; // underscores for readability (ES2021)

console.log(typeof age);  // "number"
console.log(0.1 + 0.2);  // 0.30000000000000004 (floating point!)
```

Special number values:
```js
console.log(Infinity);   // Infinity
console.log(-Infinity);  // -Infinity
console.log(NaN);        // NaN (Not a Number) — result of invalid math
console.log(typeof NaN); // "number" (quirky but true!)
```

#### 3. `boolean` — true or false
```js
const isLoggedIn = true;
const hasError = false;

console.log(typeof isLoggedIn); // "boolean"
```

#### 4. `null` — intentional absence of a value
```js
const emptyBox = null;
console.log(typeof null); // "object" — historical bug in JS, not a real object
```

#### 5. `undefined` — declared but not yet assigned
```js
let notYetSet;
console.log(notYetSet);         // undefined
console.log(typeof notYetSet);  // "undefined"
```

#### 6. `symbol` — unique identifier (advanced, ES6)
```js
const id = Symbol("id");
console.log(typeof id); // "symbol"
```

#### 7. `bigint` — integers larger than `Number.MAX_SAFE_INTEGER` (ES2020)
```js
const huge = 9007199254740991n;
console.log(typeof huge); // "bigint"
```

### Reference Type

#### 8. `object` — collections of key-value pairs (covered in Module 08)
```js
const person = { name: "Alice", age: 30 };
const colors = ["red", "green", "blue"]; // arrays are objects too
console.log(typeof person); // "object"
console.log(typeof colors); // "object"
```

## Type Coercion

JavaScript automatically converts types in certain situations. This can be surprising:

```js
console.log("5" + 3);  // "53" — number coerced to string
console.log("5" - 3);  // 2   — string coerced to number
console.log(true + 1); // 2   — true coerces to 1
console.log(false + 1);// 1   — false coerces to 0
console.log("" == false); // true — loose equality with coercion
console.log("" === false);// false — strict equality, no coercion
```

> **Best practice:** Always use `===` (strict equality) instead of `==` (loose equality) to avoid coercion surprises.

## Checking Types with `typeof`

```js
console.log(typeof "hello");    // "string"
console.log(typeof 42);         // "number"
console.log(typeof true);       // "boolean"
console.log(typeof undefined);  // "undefined"
console.log(typeof null);       // "object" (historical bug)
console.log(typeof {});         // "object"
console.log(typeof []);         // "object"
console.log(typeof function(){}); // "function"
```

## Key Takeaways

- Use `const` by default, `let` when you need reassignment.
- JavaScript has 7 primitive types + object.
- `typeof` checks a variable's type.
- Use `===` to avoid type coercion bugs.

## Examples

- `variables.js` — declaring and using variables
- `data-types.js` — all data types in action
- `type-coercion.js` — coercion examples and gotchas

## Exercises

1. `exercise-01.js` — Declare variables and log their types
2. `exercise-02.js` — Fix the type coercion bugs
