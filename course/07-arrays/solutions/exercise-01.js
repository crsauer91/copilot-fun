// Module 07 — Exercise 01 Solution

const products = [
  { name: "Laptop",     price: 999,  category: "Electronics", inStock: true  },
  { name: "T-Shirt",    price: 25,   category: "Clothing",    inStock: true  },
  { name: "Headphones", price: 149,  category: "Electronics", inStock: false },
  { name: "Jeans",      price: 59,   category: "Clothing",    inStock: true  },
  { name: "Keyboard",   price: 79,   category: "Electronics", inStock: true  },
  { name: "Sneakers",   price: 120,  category: "Clothing",    inStock: false },
  { name: "Monitor",    price: 399,  category: "Electronics", inStock: true  },
];

function getInStock(products) {
  return products.filter(p => p.inStock);
}

function getElectronics(products) {
  return products.filter(p => p.category === "Electronics");
}

function getNames(products) {
  return products.map(p => p.name);
}

function getTotalInStockValue(products) {
  return getInStock(products).reduce((total, p) => total + p.price, 0);
}

function sortByPrice(products) {
  return [...products].sort((a, b) => a.price - b.price);
}

function findByName(products, name) {
  return products.find(p => p.name === name);
}

console.log("In stock:", getInStock(products).map(p => p.name));
console.log("Electronics:", getElectronics(products).map(p => p.name));
console.log("All names:", getNames(products));
console.log("Total in-stock value: $" + getTotalInStockValue(products)); // $1561
console.log("Sorted by price:", sortByPrice(products).map(p => `${p.name}($${p.price})`));
console.log("Found:", findByName(products, "Keyboard")?.name);

module.exports = { getInStock, getElectronics, getNames, getTotalInStockValue, sortByPrice, findByName };
