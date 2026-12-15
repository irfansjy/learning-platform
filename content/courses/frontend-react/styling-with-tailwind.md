## Utility-first CSS

**Tailwind CSS** provides small single-purpose classes (`p-4`, `text-lg`, `flex`) that you compose directly in your markup. Instead of inventing class names and switching between files, you style components where they are defined. This platform uses Tailwind v4.

```tsx
function LessonCard({ title, minutes }: { title: string; minutes: number }) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-500">{minutes} minutes</p>
    </article>
  )
}
```

Every class maps to CSS you already know from the web fundamentals course: `p-4` is `padding: 1rem`, `rounded-lg` is a border radius, `flex` is `display: flex`.

## Setup with Vite

```bash
npm install tailwindcss @tailwindcss/vite
```

```ts
// vite.config.ts
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({ plugins: [react(), tailwindcss()] })
```

```css
/* src/index.css */
@import 'tailwindcss';
```

## Responsive design and states

Prefix utilities with a breakpoint or state:

```tsx
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
  ...
</div>

<button className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50">
  Continue
</button>
```

Unprefixed classes apply to all sizes (mobile first); `sm:`, `md:`, `lg:` apply from that width up. `dark:` applies in dark mode.

## Design tokens with @theme

Customize the design system in CSS:

```css
@import 'tailwindcss';

@theme {
  --color-brand-500: oklch(0.62 0.19 270);
  --font-sans: 'Inter', system-ui, sans-serif;
}
```

Now `bg-brand-500` and `font-sans` use your values.

## Keeping markup manageable

Long class lists are normal. Keep them under control by:

- **Extracting components**, not CSS classes. A `<Button variant="primary">` component is the unit of reuse.
- Using a helper like `clsx` for conditional classes:

```tsx
import clsx from 'clsx'

<li className={clsx('rounded px-3 py-2', isActive ? 'bg-indigo-50 font-medium text-indigo-700' : 'text-gray-700 hover:bg-gray-50')}>
```

- Running the official Prettier plugin, which sorts classes consistently.

## Exercises

1. Restyle your course card grid from earlier with Tailwind: responsive columns, hover shadow and a colored level badge.
2. Build a `Button` component with `primary`, `secondary` and `danger` variants and visible keyboard focus.
3. Add dark mode support to the lesson page layout.
