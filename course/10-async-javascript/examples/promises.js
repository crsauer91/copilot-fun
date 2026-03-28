// Module 10 — Example: Promises
// Run with: node course/10-async-javascript/examples/promises.js

// ── Creating a Promise ─────────────────────────────────────────────────────────
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) {
        reject(new Error(`Invalid user ID: ${id}`));
      } else {
        resolve({ id, name: `User ${id}`, email: `user${id}@example.com` });
      }
    }, 100); // simulate 100ms network delay
  });
}

function fetchPostsByUser(userId) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        { id: 1, title: `Post by user ${userId}`, likes: 42 },
        { id: 2, title: `Another post by user ${userId}`, likes: 17 },
      ]);
    }, 100);
  });
}

// ── .then() / .catch() / .finally() ──────────────────────────────────────────
console.log("Fetching user 1...");
fetchUser(1)
  .then(user => {
    console.log("Got user:", user.name);
    return fetchPostsByUser(user.id); // return next promise → chain
  })
  .then(posts => {
    console.log(`Got ${posts.length} posts`);
    posts.forEach(p => console.log(`  - ${p.title} (${p.likes} likes)`));
  })
  .catch(err => {
    console.error("Error:", err.message);
  })
  .finally(() => {
    console.log("Request sequence complete.");
  });

// ── Promise.all — run in parallel ─────────────────────────────────────────────
console.log("\nFetching users 2, 3, 4 in parallel...");
Promise.all([fetchUser(2), fetchUser(3), fetchUser(4)])
  .then(users => {
    users.forEach(u => console.log(`  ${u.name}: ${u.email}`));
  })
  .catch(err => console.error("One failed:", err.message));

// ── Promise.allSettled ────────────────────────────────────────────────────────
console.log("\nFetching users (some may fail)...");
Promise.allSettled([fetchUser(5), fetchUser(-1), fetchUser(6)])
  .then(results => {
    results.forEach((result, i) => {
      if (result.status === "fulfilled") {
        console.log(`  User ${i + 1}: ✅ ${result.value.name}`);
      } else {
        console.log(`  User ${i + 1}: ❌ ${result.reason.message}`);
      }
    });
  });
