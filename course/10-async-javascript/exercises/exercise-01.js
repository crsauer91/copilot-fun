// Module 10 — Exercise 01
// Task: Work with async JavaScript.

// Helper: simulates an async operation (do not modify)
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Helper: simulates fetching a user (do not modify)
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (typeof id !== "number" || id <= 0) {
        reject(new Error("Invalid user ID"));
      } else {
        resolve({ id, name: `User ${id}`, score: id * 10 });
      }
    }, 50);
  });
}

// ── Part 1: Convert callback-style to Promise ──────────────────────────────────
// Old callback-style function (do not modify):
function addAsync(a, b, callback) {
  setTimeout(() => callback(null, a + b), 50);
}

// TODO: Wrap addAsync in a Promise so it can be used with .then()
function addPromise(a, b) {
  return new Promise((resolve, reject) => {
    // TODO: call addAsync and resolve/reject based on the callback result
  });
}

// ── Part 2: Use async/await with error handling ────────────────────────────────
// TODO: Implement `loadUser(id)` as an async function that:
// - Calls fetchUser(id)
// - Returns the user object on success
// - Returns null if fetchUser rejects (catch the error, log it, return null)
async function loadUser(id) {
  // TODO: implement with async/await and try/catch
}

// ── Part 3: Load multiple users in parallel ────────────────────────────────────
// TODO: Implement `loadAllUsers(ids)` that fetches all users in PARALLEL
// using Promise.all. Returns an array of user objects.
async function loadAllUsers(ids) {
  // TODO: implement using Promise.all
}

// ── Part 4: Calculate total score ─────────────────────────────────────────────
// TODO: Implement `getTotalScore(ids)` as an async function that:
// - Loads all users (use loadAllUsers)
// - Returns the sum of all their `score` fields
async function getTotalScore(ids) {
  // TODO: implement
}

// Tests
async function runTests() {
  console.log("Testing addPromise...");
  const sum = await addPromise(3, 4);
  console.log("3 + 4 =", sum); // 7

  console.log("\nTesting loadUser...");
  const user = await loadUser(5);
  console.log("Loaded:", user?.name); // "User 5"

  const badUser = await loadUser(-1);
  console.log("Bad user:", badUser); // null

  console.log("\nTesting loadAllUsers...");
  const users = await loadAllUsers([1, 2, 3]);
  console.log("Users:", users.map(u => u.name));

  console.log("\nTesting getTotalScore...");
  const total = await getTotalScore([1, 2, 3, 4, 5]);
  console.log("Total score:", total); // 10+20+30+40+50 = 150
}

runTests().catch(console.error);

module.exports = { addPromise, loadUser, loadAllUsers, getTotalScore };
