## The DOM

When the browser loads HTML, it builds the **Document Object Model**: a tree of objects representing every element. JavaScript can read and change this tree, and the page updates immediately.

```html
<h1 id="title">Tasks</h1>
<ul id="task-list"></ul>
<form id="task-form">
  <label for="task">New task</label>
  <input id="task" name="task" required />
  <button type="submit">Add</button>
</form>
<script type="module" src="app.js"></script>
```

## Selecting and changing elements

```js
const title = document.querySelector('#title')
title.textContent = 'My tasks'
title.classList.add('highlight')

const items = document.querySelectorAll('li')   // all matches
```

`querySelector` takes any CSS selector.

> **Warning:** Use `textContent` for user-provided text. Setting `innerHTML` with user input lets attackers inject scripts (cross-site scripting, XSS).

## Creating elements

```js
function addTask(text) {
  const li = document.createElement('li')
  li.textContent = text
  document.querySelector('#task-list').append(li)
}
```

## Events

Respond to clicks, typing, submissions and more with `addEventListener`:

```js
const form = document.querySelector('#task-form')

form.addEventListener('submit', (event) => {
  event.preventDefault()               // stop the page reloading
  const input = form.elements.task
  addTask(input.value.trim())
  input.value = ''
  input.focus()
})
```

Common events: `click`, `submit`, `input`, `change`, `keydown`, `focus`, `blur`.

### Event delegation

Instead of a listener on every list item, put one on the parent and check the target:

```js
document.querySelector('#task-list').addEventListener('click', (event) => {
  if (event.target.matches('li')) {
    event.target.classList.toggle('done')
  }
})
```

This works for items added later, too.

## Saving state in the browser

`localStorage` stores strings that survive page reloads:

```js
const tasks = JSON.parse(localStorage.getItem('tasks') ?? '[]')
localStorage.setItem('tasks', JSON.stringify(tasks))
```

## From the DOM to React

Notice how much code goes into keeping the page in sync with your data. React, covered in its own course, flips this around: you describe what the UI should look like for given data, and React updates the DOM for you.

## Exercises

1. Build the task list above with add, toggle-done and delete, saved in `localStorage`.
2. Add a live counter showing "3 of 5 done" that updates on every change.
3. Add a text filter that hides tasks not matching what the user types (use the `input` event).
