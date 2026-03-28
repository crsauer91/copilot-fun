# Module 07: Arrays

An **array** is an ordered list of values. Each value (called an **element**) has a numbered position called an **index** (starting from `0`).

## Creating Arrays

```js
// Array literal (preferred)
const fruits = ["apple", "banana", "cherry"];

// Array constructor (less common)
const numbers = new Array(1, 2, 3);

// Empty array
const empty = [];

// Mixed types (possible but rarely useful)
const mixed = [1, "hello", true, null, { name: "Alice" }];
```

## Accessing Elements

```js
const fruits = ["apple", "banana", "cherry"];

console.log(fruits[0]);  // "apple"   — first element
console.log(fruits[1]);  // "banana"
console.log(fruits[2]);  // "cherry"
console.log(fruits[3]);  // undefined — out of bounds

// Last element
console.log(fruits[fruits.length - 1]); // "cherry"
console.log(fruits.at(-1));             // "cherry" (ES2022)
```

## Modifying Arrays

```js
const fruits = ["apple", "banana"];

// Change an element
fruits[0] = "mango";
console.log(fruits); // ["mango", "banana"]

// Note: const arrays can be mutated (only reassignment is blocked)
// fruits = []; // ❌ TypeError
fruits.push("cherry"); // ✅ mutation is allowed
```

## Array Properties

```js
const fruits = ["apple", "banana", "cherry"];
console.log(fruits.length); // 3
```

## Common Array Methods

### Adding and Removing Elements

```js
const arr = [1, 2, 3];

arr.push(4);       // add to END    → [1, 2, 3, 4]
arr.pop();         // remove END    → [1, 2, 3]
arr.unshift(0);    // add to START  → [0, 1, 2, 3]
arr.shift();       // remove START  → [1, 2, 3]

// splice(start, deleteCount, ...items) — add/remove at any position
arr.splice(1, 0, 99);   // insert 99 at index 1 → [1, 99, 2, 3]
arr.splice(1, 1);       // remove 1 element at index 1 → [1, 2, 3]
arr.splice(1, 2, 7, 8); // replace 2 elements starting at 1 → [1, 7, 8]
```

### Searching

```js
const fruits = ["apple", "banana", "cherry", "banana"];

fruits.indexOf("banana");         // 1 — first occurrence
fruits.lastIndexOf("banana");     // 3 — last occurrence
fruits.indexOf("grape");          // -1 — not found

fruits.includes("cherry");        // true
fruits.includes("grape");         // false

// find — returns first matching element
const nums = [3, 5, 8, 11, 13];
const firstBig = nums.find(n => n > 7); // 8

// findIndex — returns index of first match
const firstBigIndex = nums.findIndex(n => n > 7); // 2
```

### Transforming Arrays

These methods **return new arrays** (they don't modify the original):

```js
const numbers = [1, 2, 3, 4, 5];

// map — transform each element
const doubled = numbers.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// filter — keep elements that pass the test
const evens = numbers.filter(n => n % 2 === 0);
console.log(evens); // [2, 4]

// reduce — accumulate to a single value
const sum = numbers.reduce((total, n) => total + n, 0);
console.log(sum); // 15

// slice(start, end) — copy a portion (end is exclusive)
const middle = numbers.slice(1, 4);
console.log(middle); // [2, 3, 4]

// flat — flatten nested arrays
const nested = [1, [2, 3], [4, [5, 6]]];
console.log(nested.flat());    // [1, 2, 3, 4, [5, 6]]
console.log(nested.flat(2));   // [1, 2, 3, 4, 5, 6]

// flatMap — map then flatten one level
const sentences = ["Hello World", "Foo Bar"];
const words = sentences.flatMap(s => s.split(" "));
console.log(words); // ["Hello", "World", "Foo", "Bar"]
```

### Sorting and Reversing

```js
const fruits = ["banana", "apple", "cherry"];

// sort mutates the original array
fruits.sort();
console.log(fruits); // ["apple", "banana", "cherry"]

// Sort numbers (must provide comparator!)
const nums = [10, 2, 1, 20, 3];
nums.sort((a, b) => a - b);   // ascending
console.log(nums); // [1, 2, 3, 10, 20]

nums.sort((a, b) => b - a);   // descending
console.log(nums); // [20, 10, 3, 2, 1]

// reverse — reverses in place
nums.reverse();
console.log(nums); // [1, 2, 3, 10, 20]
```

### Joining and Splitting

```js
const fruits = ["apple", "banana", "cherry"];

console.log(fruits.join(", "));  // "apple, banana, cherry"
console.log(fruits.join(" - ")); // "apple - banana - cherry"
console.log(fruits.join(""));    // "applebananacherry"

const csv = "red,green,blue";
console.log(csv.split(",")); // ["red", "green", "blue"]
```

### Spread Operator with Arrays

```js
const a = [1, 2, 3];
const b = [4, 5, 6];

// Combine arrays
const combined = [...a, ...b]; // [1, 2, 3, 4, 5, 6]

// Copy an array (shallow)
const copy = [...a]; // [1, 2, 3]

// Pass array elements as arguments
Math.max(...a); // 3
```

## Destructuring Arrays (ES6)

```js
const [first, second, third] = ["red", "green", "blue"];
console.log(first);  // "red"
console.log(second); // "green"

// Skip elements
const [,, blue] = ["red", "green", "blue"];
console.log(blue); // "blue"

// Rest element
const [head, ...tail] = [1, 2, 3, 4, 5];
console.log(head); // 1
console.log(tail); // [2, 3, 4, 5]

// Default values
const [x = 0, y = 0, z = 0] = [10, 20];
console.log(z); // 0 (used default)
```

## Key Takeaways

- Arrays are zero-indexed.
- `push`/`pop` for the end; `unshift`/`shift` for the start.
- `map`, `filter`, `reduce` are the workhorses of array transformation.
- Spread `[...arr]` creates a shallow copy.
- Destructuring extracts values into named variables.

## Examples

- `array-basics.js`
- `array-methods.js`
- `array-destructuring.js`

## Exercises

1. `exercise-01.js` — Filter, map and reduce a list of numbers
2. `exercise-02.js` — Sort and search an array of objects
