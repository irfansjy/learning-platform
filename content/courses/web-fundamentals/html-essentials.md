## HTML gives content structure

HTML (HyperText Markup Language) describes **what** content is: a heading, a paragraph, a link, a form. CSS controls how it looks, and JavaScript controls how it behaves.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>My Learning Log</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <header>
      <h1>My Learning Log</h1>
      <nav>
        <a href="/">Home</a>
        <a href="/about">About</a>
      </nav>
    </header>
    <main>
      <article>
        <h2>Week 1: Python basics</h2>
        <p>I learned about <strong>variables</strong> and <em>loops</em>.</p>
        <img src="notes.png" alt="Handwritten notes about Python loops" />
      </article>
    </main>
    <footer><p>Built while learning.</p></footer>
  </body>
</html>
```

Elements are written with tags (`<p>...</p>`) and can have **attributes** (`href`, `src`, `alt`). Some elements, like `<img>`, have no closing tag.

## Semantic HTML

Choose elements by meaning, not appearance. `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`, `<button>` and proper heading levels (`h1` to `h6`, in order) help screen readers, search engines and other developers understand the page.

> **Warning:** Do not build buttons out of `<div>` elements. A real `<button>` is focusable with the keyboard, announced correctly by screen readers and works with Enter and Space for free.

## Lists, links and tables

```html
<ul>
  <li>Unordered item</li>
</ul>
<ol>
  <li>Ordered item</li>
</ol>
<a href="https://developer.mozilla.org" target="_blank" rel="noopener">MDN</a>

<table>
  <thead>
    <tr>
      <th>Course</th>
      <th>Lessons</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Python</td>
      <td>11</td>
    </tr>
  </tbody>
</table>
```

## Forms

Forms collect user input:

```html
<form action="/signup" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required />

  <label for="track">Track</label>
  <select id="track" name="track">
    <option value="software-engineer">Software Engineer</option>
    <option value="ai-engineer">AI Engineer</option>
  </select>

  <button type="submit">Sign up</button>
</form>
```

Every input needs a `<label>`, linked with `for` and `id`. Input types like `email`, `number` and `date` give you validation and better mobile keyboards for free.

## Accessibility basics

- Every image needs meaningful `alt` text (or `alt=""` if decorative).
- Every form field needs a label.
- The page should be usable with only a keyboard (Tab, Enter, Space, arrow keys).
- Set `lang` on `<html>`.

## Exercises

1. Build a one-page personal profile with a header, navigation, an about section, a list of skills and a contact form.
2. Navigate your page using only the keyboard. Can you reach and use everything?
3. Run your page through the [W3C validator](https://validator.w3.org/) and fix any errors.
