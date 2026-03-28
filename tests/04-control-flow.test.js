// Tests for Module 04 — Control Flow (solutions)
const { getGrade, getDayType, classify } = require("../course/04-control-flow/solutions/exercise-01");

describe("Module 04 — Control Flow", () => {
  describe("getGrade()", () => {
    test("returns correct letter grades", () => {
      expect(getGrade(100)).toBe("A");
      expect(getGrade(90)).toBe("A");
      expect(getGrade(89)).toBe("B");
      expect(getGrade(80)).toBe("B");
      expect(getGrade(79)).toBe("C");
      expect(getGrade(70)).toBe("C");
      expect(getGrade(69)).toBe("D");
      expect(getGrade(60)).toBe("D");
      expect(getGrade(59)).toBe("F");
      expect(getGrade(0)).toBe("F");
    });

    test("returns 'Invalid' for out-of-range scores", () => {
      expect(getGrade(-1)).toBe("Invalid");
      expect(getGrade(101)).toBe("Invalid");
    });
  });

  describe("getDayType()", () => {
    test("returns 'weekday' for weekdays", () => {
      ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].forEach(day => {
        expect(getDayType(day)).toBe("weekday");
      });
    });

    test("returns 'weekend' for weekend days", () => {
      expect(getDayType("Saturday")).toBe("weekend");
      expect(getDayType("Sunday")).toBe("weekend");
    });

    test("returns 'unknown' for unrecognised values", () => {
      expect(getDayType("Holiday")).toBe("unknown");
      expect(getDayType("")).toBe("unknown");
    });
  });

  describe("classify()", () => {
    test("classifies numbers correctly", () => {
      expect(classify(5)).toBe("positive");
      expect(classify(0.1)).toBe("positive");
      expect(classify(-3)).toBe("negative");
      expect(classify(-0.1)).toBe("negative");
      expect(classify(0)).toBe("zero");
    });
  });
});
