// Module 09 — Example: Classes
// Run with: node course/09-es6-features/examples/classes.js

// ── Basic class ───────────────────────────────────────────────────────────────
class Animal {
  // Private field (ES2022) — not accessible outside the class
  #energy;

  constructor(name, sound, energy = 100) {
    this.name = name;
    this.sound = sound;
    this.#energy = energy;
  }

  speak() {
    return `${this.name} says ${this.sound}!`;
  }

  eat(food) {
    this.#energy += 10;
    return `${this.name} eats ${food}. Energy: ${this.#energy}`;
  }

  getEnergy() {
    return this.#energy;
  }

  // Static method — called on the class, not on instances
  static compare(a, b) {
    return a.getEnergy() - b.getEnergy();
  }

  // toString — called when object is used in a string context
  toString() {
    return `Animal(${this.name})`;
  }
}

// ── Inheritance ────────────────────────────────────────────────────────────────
class Dog extends Animal {
  #tricks = [];

  constructor(name, energy) {
    super(name, "Woof", energy); // must call super() first
  }

  learnTrick(trick) {
    this.#tricks.push(trick);
    return `${this.name} learned: ${trick}`;
  }

  performTricks() {
    if (this.#tricks.length === 0) return `${this.name} knows no tricks yet`;
    return `${this.name} performs: ${this.#tricks.join(", ")}`;
  }

  // Override parent method
  speak() {
    return `${super.speak()} *wag tail*`;
  }
}

class Cat extends Animal {
  constructor(name, energy) {
    super(name, "Meow", energy);
  }

  purr() {
    return `${this.name} purrs 😸`;
  }
}

// ── Usage ──────────────────────────────────────────────────────────────────────
const rex = new Dog("Rex", 80);
const whiskers = new Cat("Whiskers", 120);

console.log(rex.speak());
console.log(whiskers.speak());
console.log(whiskers.purr());

console.log(rex.eat("bone"));
console.log(rex.learnTrick("sit"));
console.log(rex.learnTrick("shake"));
console.log(rex.performTricks());

// instanceof
console.log(rex instanceof Dog);    // true
console.log(rex instanceof Animal); // true
console.log(rex instanceof Cat);    // false

// Static method
const energyDiff = Animal.compare(rex, whiskers);
console.log(`Energy difference: ${energyDiff}`);
