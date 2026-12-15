## Selectors and rules

CSS (Cascading Style Sheets) is a list of rules: a **selector** chooses elements and **declarations** style them.

```css
body {
  font-family: system-ui, sans-serif;
  line-height: 1.6;
  color: #1f2937;
}

.card {               /* class selector */
  padding: 1rem;
  border-radius: 0.5rem;
  background: white;
}

#signup-form { }      /* id selector, use sparingly */
nav a:hover { }       /* descendant + pseudo-class */
```

When several rules apply, the more **specific** selector wins (id beats class beats element), and among equals the later rule wins. That is the "cascade".

## The box model

Every element is a box: content, then **padding**, then **border**, then **margin**.

```css
* { box-sizing: border-box; }  /* width includes padding and border */
```

Add this rule to every project. It makes sizes behave intuitively.

## Layout with Flexbox

Flexbox arranges items in one direction, row or column:

```css
.navbar {
  display: flex;
  justify-content: space-between;  /* main axis */
  align-items: center;             /* cross axis */
  gap: 1rem;
}
```

## Layout with Grid

Grid arranges items in two dimensions:

```css
.course-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
  gap: 1.5rem;
}
```

That one rule creates a responsive card grid that fits as many 16rem columns as the screen allows.

## Responsive design

Design for small screens first, then add rules for larger ones with **media queries**:

```css
.sidebar { display: none; }

@media (min-width: 768px) {
  .layout { display: grid; grid-template-columns: 16rem 1fr; }
  .sidebar { display: block; }
}
```

Use relative units: `rem` for sizes based on the root font size, `%` and `fr` for proportions, `vh`/`vw` for the viewport.

## Custom properties

CSS variables keep a design consistent:

```css
:root {
  --color-primary: #4f46e5;
  --radius: 0.5rem;
}
.button { background: var(--color-primary); border-radius: var(--radius); }
```

> **Note:** In the React course you will use Tailwind CSS, which applies these same concepts through utility classes. Understanding plain CSS makes Tailwind far easier.

## Exercises

1. Style your profile page: a centered content column with a max width, a flex navbar and a grid of skill cards.
2. Make the layout switch from one column on phones to two columns on screens wider than 768px.
3. Define a color palette with custom properties and add a dark theme using `@media (prefers-color-scheme: dark)`.
