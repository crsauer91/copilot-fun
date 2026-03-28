// Tests for Module 03 — Operators (solutions)
const { isEven } = require("../course/03-operators/solutions/exercise-01");

describe("Module 03 — Operators", () => {
  describe("isEven()", () => {
    test("returns true for even numbers", () => {
      expect(isEven(0)).toBe(true);
      expect(isEven(2)).toBe(true);
      expect(isEven(4)).toBe(true);
      expect(isEven(100)).toBe(true);
      expect(isEven(-6)).toBe(true);
    });

    test("returns false for odd numbers", () => {
      expect(isEven(1)).toBe(false);
      expect(isEven(3)).toBe(false);
      expect(isEven(7)).toBe(false);
      expect(isEven(-5)).toBe(false);
    });
  });
});
