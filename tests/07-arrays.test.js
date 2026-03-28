// Tests for Module 07 — Arrays (solutions)
const {
  getInStock,
  getElectronics,
  getNames,
  getTotalInStockValue,
  sortByPrice,
  findByName
} = require("../course/07-arrays/solutions/exercise-01");

const products = [
  { name: "Laptop",     price: 999,  category: "Electronics", inStock: true  },
  { name: "T-Shirt",    price: 25,   category: "Clothing",    inStock: true  },
  { name: "Headphones", price: 149,  category: "Electronics", inStock: false },
  { name: "Jeans",      price: 59,   category: "Clothing",    inStock: true  },
  { name: "Keyboard",   price: 79,   category: "Electronics", inStock: true  },
  { name: "Sneakers",   price: 120,  category: "Clothing",    inStock: false },
  { name: "Monitor",    price: 399,  category: "Electronics", inStock: true  },
];

describe("Module 07 — Arrays", () => {
  describe("getInStock()", () => {
    test("returns only in-stock items", () => {
      const result = getInStock(products);
      expect(result.every(p => p.inStock)).toBe(true);
      expect(result).toHaveLength(5);
    });
  });

  describe("getElectronics()", () => {
    test("returns only electronics", () => {
      const result = getElectronics(products);
      expect(result.every(p => p.category === "Electronics")).toBe(true);
      expect(result).toHaveLength(4);
    });
  });

  describe("getNames()", () => {
    test("returns all product names", () => {
      const names = getNames(products);
      expect(names).toHaveLength(products.length);
      expect(names).toContain("Laptop");
      expect(names).toContain("T-Shirt");
    });
  });

  describe("getTotalInStockValue()", () => {
    test("calculates correct total", () => {
      // Laptop(999) + T-Shirt(25) + Jeans(59) + Keyboard(79) + Monitor(399) = 1561
      expect(getTotalInStockValue(products)).toBe(1561);
    });
  });

  describe("sortByPrice()", () => {
    test("sorts in ascending order", () => {
      const sorted = sortByPrice(products);
      for (let i = 0; i < sorted.length - 1; i++) {
        expect(sorted[i].price).toBeLessThanOrEqual(sorted[i + 1].price);
      }
    });

    test("does not mutate the original array", () => {
      const originalFirst = products[0].name;
      sortByPrice(products);
      expect(products[0].name).toBe(originalFirst);
    });
  });

  describe("findByName()", () => {
    test("finds an existing product", () => {
      const result = findByName(products, "Keyboard");
      expect(result).toBeDefined();
      expect(result.name).toBe("Keyboard");
    });

    test("returns undefined for missing product", () => {
      expect(findByName(products, "Toaster")).toBeUndefined();
    });
  });
});
