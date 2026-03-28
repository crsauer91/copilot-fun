# Module 04: Control Flow

**Control flow** determines the order in which JavaScript statements are executed. By default, code runs top-to-bottom — control flow structures let you change that.

## The `if` Statement

Run code only when a condition is `true`:

```js
const temperature = 28;

if (temperature > 25) {
  console.log("It's hot outside! 🌞");
}
```

## `if...else`

```js
const hour = 14;

if (hour < 12) {
  console.log("Good morning!");
} else {
  console.log("Good afternoon!");
}
```

## `if...else if...else`

Chain multiple conditions:

```js
const score = 74;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else if (score >= 60) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}
// Output: "Grade: C"
```

## Truthy and Falsy Values

In JavaScript, every value is either **truthy** or **falsy** when used in a boolean context.

**Falsy values** (there are only 6):
```js
false
0
""        // empty string
null
undefined
NaN
```

**Everything else** is truthy, including:
```js
"0"        // non-empty string (even "false"!)
[]         // empty array
{}         // empty object
-1         // non-zero number
```

```js
if ("") {
  console.log("This won't run — empty string is falsy");
}

if ("hello") {
  console.log("This WILL run — non-empty string is truthy");
}
```

## The `switch` Statement

Better than long `if...else if` chains when comparing one value against many:

```js
const day = "Tuesday";

switch (day) {
  case "Monday":
    console.log("Start of the work week");
    break;
  case "Tuesday":
  case "Wednesday":
  case "Thursday":
    console.log("Middle of the work week");
    break;
  case "Friday":
    console.log("Almost the weekend!");
    break;
  case "Saturday":
  case "Sunday":
    console.log("Weekend! 🎉");
    break;
  default:
    console.log("Unknown day");
}
// Output: "Middle of the work week"
```

> **Important:** Always include `break` at the end of each `case` to prevent **fall-through** (where execution continues into the next case).

### `switch` with `return` (inside a function)

When inside a function, use `return` instead of `break`:

```js
function getDayType(day) {
  switch (day) {
    case "Saturday":
    case "Sunday":
      return "weekend";
    default:
      return "weekday";
  }
}
```

## Ternary Operator

A compact `if...else` for assigning values:

```js
// if...else version
let message;
if (age >= 18) {
  message = "Access granted";
} else {
  message = "Access denied";
}

// Ternary version (equivalent)
const message = age >= 18 ? "Access granted" : "Access denied";
```

Use the ternary for simple two-option assignments. Avoid nesting ternaries deeply — it hurts readability.

## Optional Chaining & Guard Clauses

**Guard clauses** exit a function early to avoid deep nesting:

```js
// ❌ Deeply nested — hard to read
function processOrder(order) {
  if (order) {
    if (order.items) {
      if (order.items.length > 0) {
        console.log("Processing order...");
      }
    }
  }
}

// ✅ Guard clauses — flat and readable
function processOrder(order) {
  if (!order) return;
  if (!order.items) return;
  if (order.items.length === 0) return;

  console.log("Processing order...");
}
```

## Key Takeaways

- `if...else` and `switch` control which code runs.
- Understand truthy/falsy to write cleaner conditions.
- Use `switch` when comparing one variable against many values.
- Guard clauses reduce nesting and improve readability.

## Examples

- `if-else.js` — if/else examples
- `switch.js` — switch statement examples
- `truthy-falsy.js` — truthy and falsy values

## Exercises

1. `exercise-01.js` — Grade calculator using `if...else if`
2. `exercise-02.js` — Day of the week using `switch`
