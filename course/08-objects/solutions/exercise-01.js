// Module 08 — Exercise 01 Solution

function createCart() {
  const items = [];

  return {
    addItem(name, price, quantity = 1) {
      const existing = items.find(item => item.name === name);
      if (existing) {
        existing.quantity += quantity;
      } else {
        items.push({ name, price, quantity });
      }
    },
    removeItem(name) {
      const index = items.findIndex(item => item.name === name);
      if (index !== -1) items.splice(index, 1);
    },
    updateQuantity(name, quantity) {
      if (quantity <= 0) {
        this.removeItem(name);
        return;
      }
      const item = items.find(i => i.name === name);
      if (item) item.quantity = quantity;
    },
    getTotal() {
      return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    getItems() {
      return [...items];
    },
    isEmpty() {
      return items.length === 0;
    }
  };
}

const cart = createCart();
console.log("Empty?", cart.isEmpty()); // true

cart.addItem("Apple", 0.99);
cart.addItem("Banana", 0.59, 3);
cart.addItem("Apple", 0.99);

console.log("Items:", cart.getItems());
console.log("Total:", cart.getTotal().toFixed(2)); // 3.75

cart.updateQuantity("Banana", 1);
console.log("After update total:", cart.getTotal().toFixed(2)); // 2.57

cart.removeItem("Apple");
console.log("After remove:", cart.getItems().map(i => i.name)); // ["Banana"]
console.log("Empty?", cart.isEmpty()); // false

module.exports = { createCart };
