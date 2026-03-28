// Module 04 — Exercise 01 Solution

function getGrade(score) {
  if (score < 0 || score > 100) return "Invalid";
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

function getDayType(day) {
  switch (day) {
    case "Saturday":
    case "Sunday":
      return "weekend";
    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday":
      return "weekday";
    default:
      return "unknown";
  }
}

function classify(value) {
  return value > 0 ? "positive" : value < 0 ? "negative" : "zero";
}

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
