# Module 10: Async JavaScript

JavaScript is **single-threaded** — it can only do one thing at a time. But many real-world operations (fetching data, reading files, timers) take time. **Asynchronous programming** lets JavaScript start a slow task and continue running other code while waiting.

## The Problem: Blocking Code

```js
// Synchronous — runs top-to-bottom, each line waits for the previous
console.log("Start");
const data = readFileSync("big-file.txt"); // ⚠️ blocks everything!
console.log("Done");
```

If reading a file takes 2 seconds, nothing else runs for 2 seconds.

## The Event Loop

JavaScript uses an **event loop** to handle async operations:

1. Call stack: runs synchronous code.
2. Web APIs / Node APIs: handle async tasks (timers, network, file system).
3. Callback queue: holds callbacks ready to run.
4. Event loop: pushes callbacks onto the call stack when it's empty.

```js
console.log("1");
setTimeout(() => console.log("2"), 0); // async — goes to callback queue
console.log("3");

// Output: 1, 3, 2  — "2" runs after synchronous code finishes
```

## Callbacks

The original async pattern — pass a function to be called when the task completes:

```js
function fetchUser(id, callback) {
  setTimeout(() => { // simulate async work
    const user = { id, name: "Alice" };
    callback(null, user); // null = no error
  }, 1000);
}

fetchUser(1, (error, user) => {
  if (error) {
    console.error("Error:", error);
    return;
  }
  console.log("Got user:", user.name);
});
```

### Callback Hell

Nesting callbacks gets messy fast:

```js
fetchUser(1, (err, user) => {
  if (err) return handleError(err);
  fetchPosts(user.id, (err, posts) => {
    if (err) return handleError(err);
    fetchComments(posts[0].id, (err, comments) => {
      if (err) return handleError(err);
      console.log(comments); // 😱 pyramid of doom
    });
  });
});
```

## Promises

A **Promise** represents a value that will be available in the future. It can be:
- **Pending** — operation in progress
- **Fulfilled** — operation succeeded (has a value)
- **Rejected** — operation failed (has an error)

```js
// Creating a Promise
const promise = new Promise((resolve, reject) => {
  const success = true;
  if (success) {
    resolve("Data loaded! ✅");
  } else {
    reject(new Error("Something went wrong ❌"));
  }
});

// Consuming a Promise
promise
  .then(data => {
    console.log(data); // "Data loaded! ✅"
  })
  .catch(error => {
    console.error(error.message);
  })
  .finally(() => {
    console.log("Always runs, regardless of success/failure");
  });
```

### Chaining Promises

Each `.then()` returns a new Promise, enabling clean chains:

```js
fetchUser(1)
  .then(user => fetchPosts(user.id))    // return next promise
  .then(posts => fetchComments(posts[0].id))
  .then(comments => console.log(comments))
  .catch(err => console.error(err));    // one catch for all errors
```

### `Promise.all` — run in parallel

```js
const [users, products] = await Promise.all([
  fetchUsers(),
  fetchProducts()
]);
// Both requests run simultaneously; waits for both to complete
```

### Other Promise combinators

```js
// Promise.allSettled — waits for all, even if some reject
const results = await Promise.allSettled([p1, p2, p3]);
// [{ status: "fulfilled", value: ... }, { status: "rejected", reason: ... }]

// Promise.race — resolves/rejects with the FIRST settled promise
const fastest = await Promise.race([p1, p2, p3]);

// Promise.any — resolves with the FIRST fulfilled promise (ignores rejects)
const first = await Promise.any([p1, p2, p3]);
```

## `async` / `await` (ES2017)

The cleanest way to write async code — makes it look synchronous:

```js
async function loadUserData(userId) {
  const user = await fetchUser(userId);
  const posts = await fetchPosts(user.id);
  const comments = await fetchComments(posts[0].id);
  return comments;
}
```

### Rules

- `await` can only be used inside an `async` function.
- `async` functions **always return a Promise**.
- `await` pauses the function but **not the whole program**.

### Error Handling with `try/catch`

```js
async function loadData(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to load data:", error.message);
    throw error; // re-throw if you want callers to handle it too
  } finally {
    console.log("Request complete");
  }
}
```

### Parallel Execution with `async`/`await`

```js
// ❌ Sequential — slow (waits for each before starting the next)
const user = await fetchUser(1);
const posts = await fetchPosts(1);

// ✅ Parallel — fast (start both at the same time)
const [user, posts] = await Promise.all([
  fetchUser(1),
  fetchPosts(1)
]);
```

## The `fetch` API

Built-in browser/Node.js 18+ API for HTTP requests:

```js
async function getJoke() {
  const response = await fetch("https://api.example.com/joke");
  const joke = await response.json();
  console.log(joke.text);
}

// POST request
async function createUser(userData) {
  const response = await fetch("https://api.example.com/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData)
  });

  if (!response.ok) throw new Error("Failed to create user");
  return response.json();
}
```

## Timers

```js
// Run once after a delay (milliseconds)
const timerId = setTimeout(() => {
  console.log("This runs after 2 seconds");
}, 2000);

// Cancel a timeout
clearTimeout(timerId);

// Run repeatedly at an interval
const intervalId = setInterval(() => {
  console.log("This runs every second");
}, 1000);

// Cancel an interval
clearInterval(intervalId);
```

## Key Takeaways

- JavaScript is single-threaded; async patterns prevent blocking.
- Callbacks are the original pattern but lead to "callback hell".
- Promises are cleaner and chainable.
- `async`/`await` makes async code look synchronous — the preferred pattern.
- Use `Promise.all` to run multiple async operations in parallel.

## Examples

- `callbacks.js`
- `promises.js`
- `async-await.js`

## Exercises

1. `exercise-01.js` — Convert callbacks to promises to async/await
2. `exercise-02.js` — Fetch data and handle errors gracefully
