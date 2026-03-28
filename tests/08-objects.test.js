// Tests for Module 08 — Objects (solutions)
const { createCart } = require("../course/08-objects/solutions/exercise-01");

describe("Module 08 — Objects: Shopping Cart", () => {
  let cart;

  beforeEach(() => {
    cart = createCart();
  });

  test("starts empty", () => {
    expect(cart.isEmpty()).toBe(true);
    expect(cart.getItems()).toHaveLength(0);
    expect(cart.getTotal()).toBe(0);
  });

  test("addItem adds a new item", () => {
    cart.addItem("Apple", 0.99);
    expect(cart.isEmpty()).toBe(false);
    expect(cart.getItems()).toHaveLength(1);
    expect(cart.getItems()[0]).toMatchObject({ name: "Apple", price: 0.99, quantity: 1 });
  });

  test("addItem with quantity", () => {
    cart.addItem("Banana", 0.59, 3);
    expect(cart.getItems()[0].quantity).toBe(3);
  });

  test("addItem increases quantity if item already exists", () => {
    cart.addItem("Apple", 0.99);
    cart.addItem("Apple", 0.99);
    expect(cart.getItems()).toHaveLength(1);
    expect(cart.getItems()[0].quantity).toBe(2);
  });

  test("removeItem removes an item", () => {
    cart.addItem("Apple", 0.99);
    cart.addItem("Banana", 0.59);
    cart.removeItem("Apple");
    expect(cart.getItems()).toHaveLength(1);
    expect(cart.getItems()[0].name).toBe("Banana");
  });

  test("updateQuantity changes item quantity", () => {
    cart.addItem("Apple", 0.99, 5);
    cart.updateQuantity("Apple", 2);
    expect(cart.getItems()[0].quantity).toBe(2);
  });

  test("updateQuantity with 0 removes the item", () => {
    cart.addItem("Apple", 0.99);
    cart.updateQuantity("Apple", 0);
    expect(cart.isEmpty()).toBe(true);
  });

  test("getTotal calculates correctly", () => {
    cart.addItem("Apple", 0.99, 2);   // 1.98
    cart.addItem("Banana", 0.59, 3);  // 1.77
    expect(cart.getTotal()).toBeCloseTo(3.75, 2);
  });

  test("getItems returns a copy, not the internal array", () => {
    cart.addItem("Apple", 0.99);
    const items = cart.getItems();
    items.push({ name: "Hacked", price: 0 });
    expect(cart.getItems()).toHaveLength(1); // original unchanged
  });
});
