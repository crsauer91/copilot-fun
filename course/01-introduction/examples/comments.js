// Module 01 — Example: Comments
// Run with: node course/01-introduction/examples/comments.js

// Single-line comment — everything after // is ignored

/*
  Multi-line comment
  Useful for longer explanations or temporarily
  disabling blocks of code.
*/

const x = 10; // inline comment after code

/**
 * JSDoc comment — used to document functions
 * @param {string} name - The person's name
 * @returns {string} A greeting message
 */
function greet(name) {
  return `Hello, ${name}!`;
}

console.log(greet("World"));
