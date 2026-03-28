// Tests for Module 05 — Loops (solutions)
const { multiplicationTable, sumTo, countVowels, objectToArray } = require("../course/05-loops/solutions/exercise-01");

describe("Module 05 — Loops", () => {
  describe("multiplicationTable()", () => {
    test("returns correct multiplication table", () => {
      const table = multiplicationTable(3);
      expect(table).toContain("3 x 1 = 3");
      expect(table).toContain("3 x 5 = 15");
      expect(table).toContain("3 x 10 = 30");
    });

    test("has 10 lines", () => {
      const lines = multiplicationTable(5).split("\n");
      expect(lines).toHaveLength(10);
    });
  });

  describe("sumTo()", () => {
    test("sums correctly", () => {
      expect(sumTo(1)).toBe(1);
      expect(sumTo(5)).toBe(15);
      expect(sumTo(10)).toBe(55);
      expect(sumTo(100)).toBe(5050);
    });
  });

  describe("countVowels()", () => {
    test("counts vowels correctly", () => {
      expect(countVowels("hello")).toBe(2);
      expect(countVowels("JavaScript")).toBe(3);
      expect(countVowels("")).toBe(0);
      expect(countVowels("rhythm")).toBe(0);
    });

    test("is case-insensitive", () => {
      expect(countVowels("HELLO")).toBe(2);
      expect(countVowels("Hello World")).toBe(3);
    });
  });

  describe("objectToArray()", () => {
    test("converts object to array of strings", () => {
      const result = objectToArray({ a: 1, b: 2 });
      expect(result).toEqual(["a: 1", "b: 2"]);
    });

    test("handles empty object", () => {
      expect(objectToArray({})).toEqual([]);
    });
  });
});
