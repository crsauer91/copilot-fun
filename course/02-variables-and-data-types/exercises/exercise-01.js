// Module 02 — Exercise 01
// Task: Declare variables of each primitive type and log both the value and its type.

// TODO: Declare a string variable `userName` with value "Alice"
const userName = "Alice";
// TODO: Declare a number variable `userAge` with value 28
const userAge = 28;
// TODO: Declare a boolean variable `isStudent` with value true
const isStudent = true;
// TODO: Declare a variable `address` with value null (intentional empty)
const emptyValue = null;
// TODO: Declare a variable `phoneNumber` (leave it undefined — just declare it with let, don't assign)
let phoneNumber;
// TODO: For EACH variable above, log: "<variableName> is a <typeof result>"
// Example output: "userName is a string"
console.log(`userName is a ${typeof userName}`);
console.log(`userAge is a ${typeof userAge}`);
console.log(`isStudent is a ${typeof isStudent}`);
console.log(`emptyValue is a ${typeof emptyValue}`);
console.log(`phoneNumber is a ${typeof phoneNumber}`);

// Do not edit below this line
module.exports = { userName: undefined, userAge: undefined, isStudent: undefined };
