// Module 06 — Example: Closures
// Run with: node course/06-functions/examples/closures.js

// A closure is a function that "remembers" its outer scope
// even after the outer function has returned.

// ── Basic closure ──────────────────────────────────────────────────────────────
function makeCounter(start = 0) {
  let count = start; // this variable is "closed over"

  return {
    increment() { count++; },
    decrement() { count--; },
    reset() { count = start; },
    getCount() { return count; }
  };
}

const counter = makeCounter(10);
counter.increment();
counter.increment();
counter.increment();
counter.decrement();
console.log(counter.getCount()); // 12
counter.reset();
console.log(counter.getCount()); // 10

// Two independent counters — each has its own closed-over `count`
const counterA = makeCounter();
const counterB = makeCounter(100);

counterA.increment();
counterA.increment();
counterB.decrement();

console.log(`Counter A: ${counterA.getCount()}`); // 2
console.log(`Counter B: ${counterB.getCount()}`); // 99

// ── Closure as a factory ───────────────────────────────────────────────────────
function makeMultiplier(factor) {
  return (number) => number * factor;
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);
const times10 = makeMultiplier(10);

console.log(double(5));  // 10
console.log(triple(5));  // 15
console.log(times10(5)); // 50

// ── Closure for data privacy ───────────────────────────────────────────────────
function createBankAccount(initialBalance) {
  let balance = initialBalance; // private — not accessible from outside

  return {
    deposit(amount) {
      if (amount <= 0) throw new Error("Amount must be positive");
      balance += amount;
      console.log(`Deposited $${amount}. Balance: $${balance}`);
    },
    withdraw(amount) {
      if (amount > balance) throw new Error("Insufficient funds");
      balance -= amount;
      console.log(`Withdrew $${amount}. Balance: $${balance}`);
    },
    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount(1000);
account.deposit(500);
account.withdraw(200);
console.log(`Final balance: $${account.getBalance()}`);
// console.log(account.balance); // undefined — `balance` is truly private
