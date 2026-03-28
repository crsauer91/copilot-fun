# Module 03: Operators

Operators are symbols that tell JavaScript to perform specific operations on values (called **operands**).

## Arithmetic Operators

Used for maths:

```js
const a = 10;
const b = 3;

console.log(a + b);  // 13  — addition
console.log(a - b);  // 7   — subtraction
console.log(a * b);  // 30  — multiplication
console.log(a / b);  // 3.333... — division
console.log(a % b);  // 1   — remainder (modulo)
console.log(a ** b); // 1000 — exponentiation (ES2016)
```

### Increment and Decrement

```js
let count = 5;

count++;  // post-increment: uses value THEN increments → 5, count becomes 6
++count;  // pre-increment: increments THEN uses value → 7

count--;  // post-decrement: uses value THEN decrements → 7, count becomes 6
--count;  // pre-decrement: decrements THEN uses value → 5
```

### Unary `+` and `-`

```js
let x = "5";
console.log(+x);  // 5  — converts string to number
console.log(-x);  // -5 — negates

console.log(+"3.14"); // 3.14
console.log(+true);   // 1
console.log(+false);  // 0
console.log(+"");     // 0
console.log(+"abc");  // NaN
```

## Assignment Operators

```js
let n = 10;

n += 5;  // n = n + 5  → 15
n -= 3;  // n = n - 3  → 12
n *= 2;  // n = n * 2  → 24
n /= 4;  // n = n / 4  → 6
n %= 4;  // n = n % 4  → 2
n **= 3; // n = n ** 3 → 8
```

### Logical Assignment (ES2021)

```js
let a = null;
let b = "default";

a ??= "fallback"; // assign if null or undefined → a = "fallback"
b ||= "other";    // assign if falsy → b stays "default"
b &&= b.toUpperCase(); // assign if truthy → b = "DEFAULT"
```

## Comparison Operators

Always return `true` or `false`:

```js
console.log(5 > 3);   // true  — greater than
console.log(5 < 3);   // false — less than
console.log(5 >= 5);  // true  — greater than or equal
console.log(5 <= 4);  // false — less than or equal

// Equality
console.log(5 == "5");  // true  — loose equality (type coercion)
console.log(5 === "5"); // false — strict equality (no coercion) ✅ preferred
console.log(5 != "5");  // false — loose inequality
console.log(5 !== "5"); // true  — strict inequality ✅ preferred
```

## Logical Operators

```js
// AND — true only if BOTH operands are truthy
console.log(true && true);  // true
console.log(true && false); // false

// OR — true if AT LEAST ONE operand is truthy
console.log(false || true);  // true
console.log(false || false); // false

// NOT — inverts the boolean value
console.log(!true);  // false
console.log(!false); // true
```

### Short-Circuit Evaluation

`&&` and `||` don't always evaluate the second operand:

```js
// || returns the first truthy value, or the last value
console.log("Alice" || "Bob");   // "Alice"
console.log(null || "Bob");      // "Bob"
console.log(null || undefined);  // undefined

// && returns the first falsy value, or the last value
console.log("Alice" && "Bob");   // "Bob"
console.log(null && "Bob");      // null

// Common pattern: default values
const username = userInput || "Anonymous";
```

### Nullish Coalescing `??` (ES2020)

Like `||` but only triggers on `null` or `undefined` (not other falsy values like `0` or `""`):

```js
console.log(0 || "default");   // "default" (0 is falsy)
console.log(0 ?? "default");   // 0 (0 is not null/undefined)
console.log(null ?? "default");  // "default"
console.log(undefined ?? "default"); // "default"
```

## String Operators

```js
const first = "Hello";
const last = "World";

// Concatenation
console.log(first + ", " + last + "!"); // "Hello, World!"

// Template literals (preferred ES6 way)
console.log(`${first}, ${last}!`); // "Hello, World!"
```

## Ternary Operator

A shorthand for `if/else` that returns a value:

```js
// Syntax: condition ? valueIfTrue : valueIfFalse
const age = 20;
const status = age >= 18 ? "adult" : "minor";
console.log(status); // "adult"

// Can be nested (but keep it readable)
const score = 75;
const grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "F";
console.log(grade); // "C"
```

## Optional Chaining `?.` (ES2020)

Safely access nested properties without throwing an error:

```js
const user = { profile: { name: "Alice" } };

console.log(user.profile?.name);      // "Alice"
console.log(user.address?.street);    // undefined (no error!)
console.log(user.greet?.());          // undefined (safe method call)
```

## Key Takeaways

- Use `===` and `!==` (strict) over `==` and `!=` (loose).
- `??` is safer than `||` for default values when `0` or `""` are valid.
- `?.` prevents crashes when accessing potentially missing properties.
- Short-circuit evaluation enables elegant default value patterns.

## Examples

- `arithmetic.js`
- `comparison.js`
- `logical.js`

## Exercises

1. `exercise-01.js` — Arithmetic calculations
2. `exercise-02.js` — Comparison and logical operations
