// Tests for Module 09 — ES6+ Features (solutions)
const { greet, displayUser, mergeArrays, power } = require("../course/09-es6-features/solutions/exercise-01");

describe("Module 09 — ES6+ Features", () => {
  describe("greet()", () => {
    test("uses template literal to build greeting", () => {
      expect(greet("Alice", 30)).toBe("Hello, Alice! You are 30 years old.");
      expect(greet("Bob", 25)).toBe("Hello, Bob! You are 25 years old.");
    });
  });

  describe("displayUser()", () => {
    test("extracts nested properties via destructuring", () => {
      const user = { name: "Alice", age: 30, address: { city: "Paris" } };
      expect(displayUser(user)).toBe("Alice (30) from Paris");
    });
  });

  describe("mergeArrays()", () => {
    test("merges two arrays using spread", () => {
      expect(mergeArrays([1, 2], [3, 4])).toEqual([1, 2, 3, 4]);
      expect(mergeArrays([], [1])).toEqual([1]);
      expect(mergeArrays([1], [])).toEqual([1]);
    });
  });

  describe("power()", () => {
    test("uses default exponent of 2", () => {
      expect(power(3)).toBe(9);
      expect(power(5)).toBe(25);
    });

    test("uses provided exponent", () => {
      expect(power(2, 10)).toBe(1024);
      expect(power(3, 3)).toBe(27);
    });
  });
});
