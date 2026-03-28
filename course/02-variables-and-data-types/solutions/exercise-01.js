// Module 02 — Exercise 01 Solution

const userName = "Alice";
const userAge = 28;
const isStudent = true;
const address = null;
let phoneNumber;

console.log(`userName is a ${typeof userName}`);
console.log(`userAge is a ${typeof userAge}`);
console.log(`isStudent is a ${typeof isStudent}`);
// Note: typeof null === "object" (historical JS bug)
console.log(`address is a ${typeof address}`); // "object" — check null with === null
console.log(`phoneNumber is a ${typeof phoneNumber}`);

module.exports = { userName, userAge, isStudent };
