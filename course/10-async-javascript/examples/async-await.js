// Module 10 — Example: async/await
// Run with: node course/10-async-javascript/examples/async-await.js

// Helper: simulate async operations
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) reject(new Error(`Invalid ID: ${id}`));
      else resolve({ id, name: `User ${id}`, role: id === 1 ? "admin" : "user" });
    }, 100);
  });
}

function fetchPermissions(role) {
  return new Promise(resolve => {
    setTimeout(() => {
      const perms = role === "admin"
        ? ["read", "write", "delete"]
        : ["read"];
      resolve(perms);
    }, 100);
  });
}

// ── Basic async/await ─────────────────────────────────────────────────────────
async function loadUser(id) {
  const user = await fetchUser(id);
  console.log(`Loaded: ${user.name} (${user.role})`);
  return user;
}

// ── Error handling with try/catch ─────────────────────────────────────────────
async function loadUserSafe(id) {
  try {
    const user = await fetchUser(id);
    return user;
  } catch (err) {
    console.error(`Failed to load user ${id}:`, err.message);
    return null;
  }
}

// ── Sequential vs parallel ────────────────────────────────────────────────────
async function sequentialLoad() {
  console.log("\n-- Sequential (slower) --");
  const start = Date.now();
  const user1 = await fetchUser(1);
  const user2 = await fetchUser(2);
  const user3 = await fetchUser(3);
  const elapsed = Date.now() - start;
  console.log(`Loaded 3 users sequentially in ~${elapsed}ms`);
  return [user1, user2, user3];
}

async function parallelLoad() {
  console.log("\n-- Parallel (faster) --");
  const start = Date.now();
  const [user1, user2, user3] = await Promise.all([
    fetchUser(1),
    fetchUser(2),
    fetchUser(3)
  ]);
  const elapsed = Date.now() - start;
  console.log(`Loaded 3 users in parallel in ~${elapsed}ms`);
  return [user1, user2, user3];
}

// ── Chaining async operations ─────────────────────────────────────────────────
async function loadUserWithPermissions(id) {
  const user = await fetchUser(id);
  const permissions = await fetchPermissions(user.role);
  return { ...user, permissions };
}

// ── Run everything ─────────────────────────────────────────────────────────────
async function main() {
  // Basic usage
  await loadUser(1);
  await loadUser(2);

  // Error handling
  console.log("\n-- Error handling --");
  const bad = await loadUserSafe(-1);
  console.log("Result for bad ID:", bad);

  // Sequential vs parallel
  await sequentialLoad();
  await parallelLoad();

  // Chained operations
  console.log("\n-- User with permissions --");
  const userWithPerms = await loadUserWithPermissions(1);
  console.log(`${userWithPerms.name} can: ${userWithPerms.permissions.join(", ")}`);
}

main().catch(console.error);
