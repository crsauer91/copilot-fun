// Module 04 — Exercise 01
// Task: Build a grade calculator and a day-type checker.

// TODO: Implement `getGrade(score)` that returns a letter grade:
// 90-100 → "A", 80-89 → "B", 70-79 → "C", 60-69 → "D", 0-59 → "F"
// Also handle invalid scores (< 0 or > 100) → return "Invalid"
function getGrade(score) {
  // TODO: implement using if/else if/else
}

// TODO: Implement `getDayType(day)` using a switch statement:
// "Saturday" or "Sunday" → "weekend"
// Any weekday name → "weekday"
// Anything else → "unknown"
function getDayType(day) {
  // TODO: implement using switch
}

// TODO: Implement `classify(value)` using the ternary operator:
// Returns "positive" if value > 0, "negative" if value < 0, "zero" if value === 0
function classify(value) {
  // TODO: implement using ternary (no if/else allowed!)
}

// Test your implementations
console.log(getGrade(95));   // A
console.log(getGrade(83));   // B
console.log(getGrade(71));   // C
console.log(getGrade(65));   // D
console.log(getGrade(42));   // F
console.log(getGrade(105));  // Invalid

console.log(getDayType("Monday"));    // weekday
console.log(getDayType("Saturday"));  // weekend
console.log(getDayType("Holiday"));   // unknown

console.log(classify(5));   // positive
console.log(classify(-3));  // negative
console.log(classify(0));   // zero

module.exports = { getGrade, getDayType, classify };
