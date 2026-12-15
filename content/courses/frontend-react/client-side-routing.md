## Single-page applications

In a traditional website, every link loads a whole new HTML page from the server. A **single-page application** (SPA) loads once, then swaps components in and out as the URL changes, which feels instant. **Client-side routing** maps URLs to components while keeping the browser's back button, bookmarks and shareable links working.

React Router is the most common choice, and it is what this platform uses.

## Defining routes

```tsx
// router.tsx
import { createBrowserRouter } from 'react-router'
import RootLayout from './layouts/RootLayout'
import HomePage from './pages/HomePage'
import CoursePage from './pages/CoursePage'
import LessonPage from './pages/LessonPage'
import NotFoundPage from './pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'courses/:courseSlug', element: <CoursePage /> },
      { path: 'courses/:courseSlug/:lessonSlug', element: <LessonPage /> },
    ],
  },
])
```

```tsx
// main.tsx
import { RouterProvider } from 'react-router'
import { router } from './router'

createRoot(document.getElementById('root')!).render(<RouterProvider router={router} />)
```

## Layouts and Outlet

A parent route renders shared UI (header, footer) and an `<Outlet />` where the matching child appears:

```tsx
import { Outlet } from 'react-router'

export default function RootLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
```

## Links and URL parameters

```tsx
import { Link, NavLink, useParams, useNavigate } from 'react-router'

function LessonPage() {
  const { courseSlug, lessonSlug } = useParams()
  const navigate = useNavigate()
  // ...look up the lesson...
  return (
    <>
      <Link to={`/courses/${courseSlug}`}>Back to course</Link>
      <button type="button" onClick={() => navigate(`/courses/${courseSlug}/${nextSlug}`)}>
        Next lesson
      </button>
    </>
  )
}
```

Use `<Link>` instead of `<a>` for internal links so the page does not reload. `<NavLink>` adds an active state, useful for highlighting the current lesson in a sidebar.

## Query strings

Keep shareable UI state like filters in the URL:

```tsx
import { useSearchParams } from 'react-router'

const [params, setParams] = useSearchParams()
const level = params.get('level') ?? 'all'
setParams({ level: 'beginner' })
```

## Deployment note

Because all URLs are handled by the browser, your host must serve `index.html` for any path that is not a file, otherwise refreshing `/courses/x` gives a 404. Most static hosts have a "SPA fallback" setting.

## Exercises

1. Build a three-page app (home, course, lesson) with a shared layout and a 404 page.
2. Add a sidebar that lists lessons with `NavLink` and highlights the current one.
3. Store a lesson search filter in the query string so the filtered view can be shared as a link.
