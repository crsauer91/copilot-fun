// Module 10 — Exercise 01 Solution

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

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

function addAsync(a, b, callback) {
  setTimeout(() => callback(null, a + b), 50);
}

function addPromise(a, b) {
  return new Promise((resolve, reject) => {
    addAsync(a, b, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
}

async function loadUser(id) {
  try {
    return await fetchUser(id);
  } catch (err) {
    console.error(`Failed to load user ${id}:`, err.message);
    return null;
  }
}

async function loadAllUsers(ids) {
  return Promise.all(ids.map(id => fetchUser(id)));
}

async function getTotalScore(ids) {
  const users = await loadAllUsers(ids);
  return users.reduce((sum, user) => sum + user.score, 0);
}

async function runTests() {
  console.log("Testing addPromise...");
  const sum = await addPromise(3, 4);
  console.log("3 + 4 =", sum); // 7

  console.log("\nTesting loadUser...");
  const user = await loadUser(5);
  console.log("Loaded:", user?.name);

  const badUser = await loadUser(-1);
  console.log("Bad user:", badUser); // null

  console.log("\nTesting loadAllUsers...");
  const users = await loadAllUsers([1, 2, 3]);
  console.log("Users:", users.map(u => u.name));

  console.log("\nTesting getTotalScore...");
  const total = await getTotalScore([1, 2, 3, 4, 5]);
  console.log("Total score:", total); // 150
}

runTests().catch(console.error);

module.exports = { addPromise, loadUser, loadAllUsers, getTotalScore };
