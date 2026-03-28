# Module 01: Introduction to JavaScript

## What Is JavaScript?

JavaScript is a **programming language** that runs in web browsers and (via Node.js) on servers. It is the only language that runs natively in web browsers, making it essential for building interactive websites.

### A Brief History
- Created in **1995** by Brendan Eich in just 10 days.
- Originally called "LiveScript", renamed to JavaScript for marketing reasons.
- Standardised as **ECMAScript** (ES). Modern JavaScript refers to ES6+ (ES2015 and later).
- Today, JavaScript is also used for backend development (Node.js), mobile apps (React Native), and desktop apps (Electron).

## Where Does JavaScript Run?

| Environment | How to Run |
|-------------|-----------|
| **Browser** | Open DevTools (F12) → Console tab |
| **Node.js** | Install Node.js, then run `node script.js` in your terminal |
| **Online** | [jsfiddle.net](https://jsfiddle.net), [codepen.io](https://codepen.io), [repl.it](https://replit.com) |

## Your First JavaScript Program

The classic "Hello, World!" program:

```js
console.log("Hello, World!");
```

`console.log()` prints output to the console (browser DevTools or terminal). You'll use it constantly for debugging.

## Adding JavaScript to a Web Page

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My First JS Page</title>
  </head>
  <body>
    <h1>Hello!</h1>

    <!-- Option 1: inline script -->
    <script>
      console.log("Inline script running!");
    </script>

    <!-- Option 2: external file (recommended) -->
    <script src="app.js"></script>
  </body>
</html>
```

> **Best practice:** Place your `<script>` tags at the **bottom** of `<body>` so the HTML loads before the script runs.

## Comments

```js
// This is a single-line comment

/*
  This is a
  multi-line comment
*/
```

Comments are ignored by JavaScript — use them to explain your code.

## Key Takeaways

- JavaScript makes web pages interactive.
- Use `console.log()` to print values and debug.
- JavaScript runs in the browser and in Node.js.
- Comments help others (and future you) understand your code.

## Examples

See the [`examples/`](./examples/) folder for runnable code:
- `hello-world.js` — your first program
- `comments.js` — how to write comments
- `console-methods.js` — other useful console methods

## Exercises

See the [`exercises/`](./exercises/) folder:
1. `exercise-01.js` — Print your name and favourite language to the console
2. `exercise-02.js` — Write a comment-annotated greeting script

Check [`solutions/`](./solutions/) when you're done!
