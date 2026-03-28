// Tests for Module 10 — Async JavaScript (solutions)
const { addPromise, loadUser, loadAllUsers, getTotalScore } = require("../course/10-async-javascript/solutions/exercise-01");

describe("Module 10 — Async JavaScript", () => {
  describe("addPromise()", () => {
    test("resolves with the sum", async () => {
      await expect(addPromise(3, 4)).resolves.toBe(7);
      await expect(addPromise(0, 0)).resolves.toBe(0);
      await expect(addPromise(-5, 5)).resolves.toBe(0);
    });
  });

  describe("loadUser()", () => {
    test("returns a user object for a valid ID", async () => {
      const user = await loadUser(5);
      expect(user).not.toBeNull();
      expect(user.id).toBe(5);
      expect(user.name).toBe("User 5");
    });

    test("returns null for an invalid ID", async () => {
      const user = await loadUser(-1);
      expect(user).toBeNull();
    });
  });

  describe("loadAllUsers()", () => {
    test("fetches all users in parallel", async () => {
      const users = await loadAllUsers([1, 2, 3]);
      expect(users).toHaveLength(3);
      expect(users[0].id).toBe(1);
      expect(users[1].id).toBe(2);
      expect(users[2].id).toBe(3);
    });

    test("handles an empty array", async () => {
      const users = await loadAllUsers([]);
      expect(users).toEqual([]);
    });
  });

  describe("getTotalScore()", () => {
    test("returns sum of all user scores", async () => {
      // User ids [1,2,3,4,5] → scores [10,20,30,40,50] → total 150
      const total = await getTotalScore([1, 2, 3, 4, 5]);
      expect(total).toBe(150);
    });

    test("returns 0 for empty array", async () => {
      const total = await getTotalScore([]);
      expect(total).toBe(0);
    });
  });
});
