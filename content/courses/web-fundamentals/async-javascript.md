## Why asynchronous code?

Network requests take time. If JavaScript waited for each one, the whole page would freeze. Instead, slow operations run in the background and JavaScript continues; you supply code to run when the result arrives.

## Promises

A **Promise** represents a value that will be available later. It is either pending, fulfilled (with a value) or rejected (with an error).

```js
fetch('https://api.github.com/users/octocat')
  .then((response) => response.json())
  .then((user) => console.log(user.name))
  .catch((error) => console.error('Request failed', error))
```

## async and await

`async`/`await` lets you write the same thing as if it were sequential:

```js
async function loadUser(username) {
  const response = await fetch(`https://api.github.com/users/${username}`)
  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status}`)
  }
  return response.json()
}

try {
  const user = await loadUser('octocat')
  console.log(user.public_repos)
} catch (error) {
  console.error(error)
}
```

`await` pauses only this function, not the page. An `async` function always returns a Promise.

> **Warning:** `fetch` only rejects on network failures. A 404 or 500 response still "succeeds", so always check `response.ok`.

## Sending data

```js
const response = await fetch('/api/enrollments', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ courseId: 42 }),
})
```

## Running things in parallel

```js
const [user, repos] = await Promise.all([
  fetch('/api/user').then((r) => r.json()),
  fetch('/api/repos').then((r) => r.json()),
])
```

Awaiting one after another would take the sum of both durations; `Promise.all` takes only as long as the slowest.

## Loading and error states

Real UIs show three states for any request: **loading**, **error** and **success**.

```js
async function showRepos(username) {
  const list = document.querySelector('#repos')
  list.textContent = 'Loading...'
  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos`)
    if (!res.ok) throw new Error(`Status ${res.status}`)
    const repos = await res.json()
    list.replaceChildren(
      ...repos.map((r) => Object.assign(document.createElement('li'), { textContent: r.name })),
    )
  } catch (err) {
    list.textContent = `Could not load repositories: ${err.message}`
  }
}
```

## The event loop, briefly

JavaScript runs on a single thread. Finished background work queues callbacks, and the **event loop** runs them when the current code finishes. This is why a long synchronous loop freezes the page, and why Node.js servers must avoid blocking work. You will revisit this in the Node.js course.

## Exercises

1. Build a page with a username input that shows that GitHub user's avatar and public repositories, with loading and error states.
2. Use `Promise.all` to load three users at once and time it against loading them one by one (`performance.now()`).
3. Write `fetchWithTimeout(url, ms)` using `AbortController` that cancels slow requests.
