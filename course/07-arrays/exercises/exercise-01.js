// Module 07 — Exercise 01
// Task: Use array methods to process a list of products.

const products = [
  { name: "Laptop",     price: 999,  category: "Electronics", inStock: true  },
  { name: "T-Shirt",    price: 25,   category: "Clothing",    inStock: true  },
  { name: "Headphones", price: 149,  category: "Electronics", inStock: false },
  { name: "Jeans",      price: 59,   category: "Clothing",    inStock: true  },
  { name: "Keyboard",   price: 79,   category: "Electronics", inStock: true  },
  { name: "Sneakers",   price: 120,  category: "Clothing",    inStock: false },
  { name: "Monitor",    price: 399,  category: "Electronics", inStock: true  },
];

// TODO: Use filter() to get only in-stock products
function getInStock(products) {
  // TODO: implement
}

// TODO: Use filter() to get electronics only
function getElectronics(products) {
  // TODO: implement
}

// TODO: Use map() to get an array of product names only
function getNames(products) {
  // TODO: implement
}

// TODO: Use reduce() to calculate the total price of all in-stock products
function getTotalInStockValue(products) {
  // TODO: implement
}

// TODO: Use sort() to sort products by price (ascending)
function sortByPrice(products) {
  // TODO: implement — return a NEW sorted array, don't mutate the original
}

// TODO: Use find() to find the product named "Keyboard"
function findByName(products, name) {
  // TODO: implement
}

// Tests
console.log("In stock:", getInStock(products).map(p => p.name));
console.log("Electronics:", getElectronics(products).map(p => p.name));
console.log("All names:", getNames(products));
console.log("Total in-stock value: $" + getTotalInStockValue(products));
console.log("Sorted by price:", sortByPrice(products).map(p => `${p.name}($${p.price})`));
console.log("Found:", findByName(products, "Keyboard")?.name);

module.exports = { getInStock, getElectronics, getNames, getTotalInStockValue, sortByPrice, findByName };
