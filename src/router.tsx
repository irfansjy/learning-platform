import { createBrowserRouter } from 'react-router'
import { RootLayout } from './layouts/RootLayout'
import { CatalogPage } from './pages/CatalogPage'
import { CoursePage } from './pages/CoursePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProgressPage } from './pages/ProgressPage'
import { TrackPage } from './pages/TrackPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: (
      <RootLayout>
        <NotFoundPage />
      </RootLayout>
    ),
    children: [
      { index: true, element: <HomePage /> },
      { path: 'tracks/:trackId', element: <TrackPage /> },
      { path: 'courses', element: <CatalogPage /> },
      { path: 'courses/:courseSlug', element: <CoursePage /> },
      {
        path: 'courses/:courseSlug/exam',
        lazy: () => import('./pages/ExamPage').then((m) => ({ Component: m.ExamPage })),
      },
      {
        path: 'courses/:courseSlug/:lessonSlug',
        // Markdown + syntax highlighting are heavy, so lesson pages load on demand.
        lazy: () => import('./pages/LessonPage').then((m) => ({ Component: m.LessonPage })),
      },
      { path: 'progress', element: <ProgressPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
