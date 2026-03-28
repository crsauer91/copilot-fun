// Module 01 — Example: Console Methods
// Run with: node course/01-introduction/examples/console-methods.js

// console.log — general output
console.log("Regular log message");

// console.error — error output (appears in red in many terminals)
console.error("Something went wrong!");

// console.warn — warning output
console.warn("This is a warning");

// console.table — displays arrays/objects as a table
const users = [
  { name: "Alice", age: 30 },
  { name: "Bob", age: 25 },
];
console.table(users);

// console.group / console.groupEnd — group related output
console.group("User Details");
console.log("Name: Alice");
console.log("Age: 30");
console.groupEnd();

// console.time / console.timeEnd — measure elapsed time
console.time("loop");
for (let i = 0; i < 100000; i++) {}
console.timeEnd("loop");

// console.assert — logs an error if the condition is false
console.assert(1 + 1 === 2, "Math is broken!"); // no output (passes)
console.assert(1 + 1 === 3, "This will print");  // prints error
