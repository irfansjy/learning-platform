import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-4 text-slate-600">The page you are looking for does not exist.</p>
      <Link to="/" className="mt-6 inline-block font-medium text-indigo-600 hover:text-indigo-500">
        Back to home
      </Link>
    </section>
  )
}
