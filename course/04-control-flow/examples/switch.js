// Module 04 — Example: Switch Statement
// Run with: node course/04-control-flow/examples/switch.js

// ── Basic switch ──────────────────────────────────────────────────────────────
function getDayName(dayNumber) {
  switch (dayNumber) {
    case 0: return "Sunday";
    case 1: return "Monday";
    case 2: return "Tuesday";
    case 3: return "Wednesday";
    case 4: return "Thursday";
    case 5: return "Friday";
    case 6: return "Saturday";
    default: return "Invalid day";
  }
}

for (let i = 0; i <= 7; i++) {
  console.log(`Day ${i}: ${getDayName(i)}`);
}

// ── Fall-through (grouping cases) ─────────────────────────────────────────────
function getSeasonActivity(month) {
  switch (month) {
    case "December":
    case "January":
    case "February":
      return "Build a snowman ⛄";
    case "March":
    case "April":
    case "May":
      return "Go hiking 🌸";
    case "June":
    case "July":
    case "August":
      return "Go swimming 🏊";
    case "September":
    case "October":
    case "November":
      return "Jump in leaf piles 🍂";
    default:
      return "Stay home 🏠";
  }
}

console.log("\nSeason activities:");
["January", "April", "July", "October"].forEach(m => {
  console.log(`${m}: ${getSeasonActivity(m)}`);
});

// ── switch vs if/else ─────────────────────────────────────────────────────────
// Prefer switch when:
// - comparing a single variable against many specific values
// - the cases are clear constants (not ranges)
// Prefer if/else when:
// - comparing ranges (score >= 90)
// - complex conditions (a > b && c < d)
