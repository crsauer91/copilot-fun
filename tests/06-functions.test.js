// Tests for Module 06 — Functions (solutions)
const { circleArea, celsiusToFahrenheit, repeat, makeAdder } = require("../course/06-functions/solutions/exercise-01");

describe("Module 06 — Functions", () => {
  describe("circleArea()", () => {
    test("calculates correct area", () => {
      expect(circleArea(1)).toBe(3.14);
      expect(circleArea(5)).toBe(78.54);
      expect(circleArea(0)).toBe(0);
    });
  });

  describe("celsiusToFahrenheit()", () => {
    test("converts correctly", () => {
      expect(celsiusToFahrenheit(0)).toBe(32);
      expect(celsiusToFahrenheit(100)).toBe(212);
      expect(celsiusToFahrenheit(-40)).toBe(-40);
      expect(celsiusToFahrenheit(37)).toBeCloseTo(98.6, 1);
    });
  });

  describe("repeat()", () => {
    test("repeats with given count", () => {
      expect(repeat("hello", 2)).toBe("hello hello");
      expect(repeat("x", 1)).toBe("x");
      expect(repeat("a", 4)).toBe("a a a a");
    });

    test("defaults to 3 repetitions", () => {
      expect(repeat("hi")).toBe("hi hi hi");
    });
  });

  describe("makeAdder()", () => {
    test("returns a function that adds the correct amount", () => {
      const add5 = makeAdder(5);
      expect(add5(0)).toBe(5);
      expect(add5(10)).toBe(15);
      expect(add5(-5)).toBe(0);

      const add10 = makeAdder(10);
      expect(add10(5)).toBe(15);
    });

    test("each adder is independent", () => {
      const add3 = makeAdder(3);
      const add7 = makeAdder(7);
      expect(add3(2)).toBe(5);
      expect(add7(2)).toBe(9);
    });
  });
});
