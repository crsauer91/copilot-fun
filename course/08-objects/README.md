# Module 08: Objects

An **object** is a collection of related data and functionality stored as **key-value pairs** (also called properties). Objects model real-world things.

## Creating Objects

### Object Literal (most common)

```js
const person = {
  name: "Alice",
  age: 30,
  city: "Paris"
};
```

### Constructor Function

```js
function Person(name, age) {
  this.name = name;
  this.age = age;
}

const alice = new Person("Alice", 30);
```

### Class (ES6 — covered more in ES6 module)

```js
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const alice = new Person("Alice", 30);
```

## Accessing Properties

```js
const car = { make: "Toyota", model: "Camry", year: 2022 };

// Dot notation (preferred when key is a valid identifier)
console.log(car.make);  // "Toyota"

// Bracket notation (required for dynamic keys or keys with spaces)
console.log(car["model"]);       // "Camry"
const key = "year";
console.log(car[key]);           // 2022
```

## Modifying Objects

```js
const user = { name: "Bob", age: 25 };

// Update a property
user.age = 26;

// Add a new property
user.email = "bob@example.com";

// Delete a property
delete user.email;

console.log(user); // { name: "Bob", age: 26 }
```

Note: `const` prevents reassignment, not mutation:
```js
const user = { name: "Bob" };
user.name = "Alice"; // ✅ mutation allowed
// user = {};        // ❌ TypeError
```

## Methods

When a function is stored as an object property, it's called a **method**:

```js
const calculator = {
  add(a, b) {
    return a + b;
  },
  subtract(a, b) {
    return a - b;
  }
};

console.log(calculator.add(5, 3));      // 8
console.log(calculator.subtract(5, 3)); // 2
```

### `this` Inside Methods

`this` refers to the object the method was called on:

```js
const person = {
  name: "Alice",
  greet() {
    console.log(`Hi, I'm ${this.name}!`);
  }
};

person.greet(); // "Hi, I'm Alice!"
```

> ⚠️ Arrow functions do **not** have their own `this` — avoid using them as object methods when you need `this`.

## Checking for Properties

```js
const person = { name: "Alice", age: 30 };

// in operator
console.log("name" in person); // true
console.log("email" in person); // false

// hasOwnProperty
console.log(person.hasOwnProperty("name")); // true

// Optional chaining
console.log(person?.address?.city); // undefined (no error)
```

## Iterating Over Objects

```js
const scores = { alice: 95, bob: 87, carol: 92 };

// Keys
for (const key in scores) {
  console.log(`${key}: ${scores[key]}`);
}

// Object.keys() — array of keys
Object.keys(scores).forEach(key => console.log(key));
// ["alice", "bob", "carol"]

// Object.values() — array of values
Object.values(scores); // [95, 87, 92]

// Object.entries() — array of [key, value] pairs
Object.entries(scores).forEach(([name, score]) => {
  console.log(`${name} scored ${score}`);
});
```

## Destructuring Objects (ES6)

Extract properties into named variables:

```js
const person = { name: "Alice", age: 30, city: "Paris" };

const { name, age } = person;
console.log(name); // "Alice"
console.log(age);  // 30

// Rename while destructuring
const { name: fullName, city: location } = person;
console.log(fullName);  // "Alice"
console.log(location);  // "Paris"

// Default values
const { name: n, country = "Unknown" } = person;
console.log(country); // "Unknown"

// In function parameters
function greet({ name, age }) {
  console.log(`${name} is ${age} years old`);
}
greet(person);
```

## Spread and Rest with Objects

```js
const defaults = { theme: "light", lang: "en", fontSize: 14 };
const userPrefs = { theme: "dark", fontSize: 16 };

// Merge objects (later properties override earlier)
const settings = { ...defaults, ...userPrefs };
console.log(settings);
// { theme: "dark", lang: "en", fontSize: 16 }

// Clone an object (shallow)
const copy = { ...person };

// Remove a property while copying (rest)
const { age: _, ...withoutAge } = person;
console.log(withoutAge); // { name: "Alice", city: "Paris" }
```

## Computed Property Names (ES6)

```js
const key = "name";
const obj = {
  [key]: "Alice",          // { name: "Alice" }
  [`get${key}`]() {        // { getName() { ... } }
    return this.name;
  }
};
```

## Shorthand Properties and Methods (ES6)

```js
const name = "Alice";
const age = 30;

// Old way
const person1 = { name: name, age: age };

// Shorthand (variable name matches key name)
const person2 = { name, age };

// Method shorthand
const obj = {
  greet() { return "Hello!"; }
  // vs: greet: function() { return "Hello!"; }
};
```

## Nested Objects

```js
const company = {
  name: "TechCorp",
  address: {
    street: "123 Main St",
    city: "San Francisco",
    country: "USA"
  },
  employees: [
    { name: "Alice", role: "Engineer" },
    { name: "Bob",   role: "Designer" }
  ]
};

console.log(company.address.city);      // "San Francisco"
console.log(company.employees[0].name); // "Alice"
```

## Key Takeaways

- Objects store related data as key-value pairs.
- Use dot notation; use bracket notation for dynamic keys.
- `this` inside a method refers to the object.
- Destructuring pulls properties into variables cleanly.
- Spread `{...obj}` creates a shallow copy.

## Examples

- `object-basics.js`
- `object-methods.js`
- `object-destructuring.js`

## Exercises

1. `exercise-01.js` — Create and manipulate objects
2. `exercise-02.js` — Build a shopping cart using objects and arrays
