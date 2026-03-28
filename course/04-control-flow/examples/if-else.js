// Module 04 — Example: If/Else
// Run with: node course/04-control-flow/examples/if-else.js

// ── Basic if ──────────────────────────────────────────────────────────────────
const hour = new Date().getHours();

if (hour < 12) {
  console.log("Good morning! ☀️");
} else if (hour < 18) {
  console.log("Good afternoon! 🌤️");
} else {
  console.log("Good evening! 🌙");
}

// ── Truthy/Falsy ──────────────────────────────────────────────────────────────
const values = [0, "", null, undefined, NaN, false, "hello", 1, [], {}];
console.log("\nTruthy/Falsy check:");
values.forEach(v => {
  console.log(`  ${JSON.stringify(v)} → ${v ? "truthy" : "falsy"}`);
});

// ── Guard clauses ─────────────────────────────────────────────────────────────
function processOrder(order) {
  if (!order) {
    console.log("No order provided");
    return;
  }
  if (!order.items || order.items.length === 0) {
    console.log("Order has no items");
    return;
  }
  console.log(`Processing ${order.items.length} items for ${order.customer}`);
}

processOrder(null);
processOrder({ customer: "Alice", items: [] });
processOrder({ customer: "Bob", items: ["apple", "banana"] });

// ── Grade calculator ──────────────────────────────────────────────────────────
function getGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

[95, 85, 72, 65, 45].forEach(s => {
  console.log(`Score ${s} → Grade ${getGrade(s)}`);
});
