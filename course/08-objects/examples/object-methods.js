// Module 08 — Example: Object Methods
// Run with: node course/08-objects/examples/object-methods.js

// ── Object.keys / values / entries ────────────────────────────────────────────
const scores = { alice: 95, bob: 87, carol: 92, dave: 78 };

console.log("Keys:", Object.keys(scores));    // ["alice", "bob", "carol", "dave"]
console.log("Values:", Object.values(scores)); // [95, 87, 92, 78]
console.log("Entries:", Object.entries(scores));

// Find the top scorer using Object.entries + reduce
const [topName, topScore] = Object.entries(scores).reduce(
  ([bestName, bestScore], [name, score]) =>
    score > bestScore ? [name, score] : [bestName, bestScore],
  ["", -Infinity]
);
console.log(`Top scorer: ${topName} with ${topScore}`);

// ── Object.assign ─────────────────────────────────────────────────────────────
const target = { a: 1, b: 2 };
const source = { b: 99, c: 3 };
const merged = Object.assign({}, target, source); // {} = don't mutate target
console.log("Merged:", merged); // { a: 1, b: 99, c: 3 }

// ── Object.freeze / Object.seal ───────────────────────────────────────────────
const config = Object.freeze({ host: "localhost", port: 3000 });
config.port = 9999;  // silently fails (throws in strict mode)
console.log("Frozen config port:", config.port); // 3000 — unchanged

// ── this in methods ───────────────────────────────────────────────────────────
const person = {
  firstName: "Alice",
  lastName: "Smith",
  get fullName() {              // getter — accessed as property
    return `${this.firstName} ${this.lastName}`;
  },
  set fullName(name) {          // setter — assigned as property
    [this.firstName, this.lastName] = name.split(" ");
  },
  greet() {
    return `Hi, I'm ${this.fullName}!`;
  }
};

console.log(person.fullName);  // "Alice Smith"
person.fullName = "Bob Jones";
console.log(person.firstName); // "Bob"
console.log(person.greet());   // "Hi, I'm Bob Jones!"

// ── Chaining methods ──────────────────────────────────────────────────────────
class QueryBuilder {
  #conditions = [];
  #limit = null;

  where(condition) {
    this.#conditions.push(condition);
    return this; // return `this` to allow chaining
  }

  take(n) {
    this.#limit = n;
    return this;
  }

  build() {
    const where = this.#conditions.length
      ? `WHERE ${this.#conditions.join(" AND ")}`
      : "";
    const limit = this.#limit ? `LIMIT ${this.#limit}` : "";
    return `SELECT * FROM table ${where} ${limit}`.trim();
  }
}

const query = new QueryBuilder()
  .where("age > 18")
  .where("active = true")
  .take(10)
  .build();

console.log(query);
// SELECT * FROM table WHERE age > 18 AND active = true LIMIT 10
