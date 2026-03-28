// Module 08 — Exercise 01
// Task: Build a simple shopping cart using objects and arrays.

// TODO: Implement `createCart()` that returns a cart object with these methods:
// - addItem(name, price, quantity = 1) — adds an item or increases quantity
// - removeItem(name) — removes an item completely
// - updateQuantity(name, quantity) — updates item quantity
// - getTotal() — returns the total price (sum of price * quantity for each item)
// - getItems() — returns an array of item objects
// - isEmpty() — returns true if the cart has no items

function createCart() {
  // TODO: implement
  // Hint: use an array of { name, price, quantity } objects internally

  return {
    addItem(name, price, quantity = 1) {
      // TODO: if item already exists, increase quantity; otherwise add new item
    },
    removeItem(name) {
      // TODO: remove the item with the given name
    },
    updateQuantity(name, quantity) {
      // TODO: update the quantity of the named item
      // If quantity <= 0, remove the item entirely
    },
    getTotal() {
      // TODO: calculate and return total price
    },
    getItems() {
      // TODO: return the items array (or a copy)
    },
    isEmpty() {
      // TODO: return true if no items
    }
  };
}

// Tests
const cart = createCart();
console.log("Empty?", cart.isEmpty()); // true

cart.addItem("Apple", 0.99);
cart.addItem("Banana", 0.59, 3);
cart.addItem("Apple", 0.99);     // adds another Apple (quantity should be 2)

console.log("Items:", cart.getItems());
console.log("Total:", cart.getTotal().toFixed(2)); // 0.99*2 + 0.59*3 = 3.75

cart.updateQuantity("Banana", 1);
console.log("After update total:", cart.getTotal().toFixed(2)); // 0.99*2 + 0.59*1 = 2.57

cart.removeItem("Apple");
console.log("After remove:", cart.getItems().map(i => i.name)); // ["Banana"]
console.log("Empty?", cart.isEmpty()); // false

module.exports = { createCart };
