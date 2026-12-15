import { useSearchParams } from 'react-router'
import { courses, getCourseTracks, tracks } from '../content'
import type { Level } from '../content/types'
import { CourseCard } from '../components/CourseCard'

const levels: Level[] = ['beginner', 'intermediate', 'advanced']

export function CatalogPage() {
  const [params, setParams] = useSearchParams()
  const track = params.get('track') ?? ''
  const level = params.get('level') ?? ''
  const q = (params.get('q') ?? '').toLowerCase()

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const filtered = courses.filter(
    (c) =>
      (!track || getCourseTracks(c.slug).some((t) => t.id === track)) &&
      (!level || c.level === level) &&
      (!q || `${c.title} ${c.summary}`.toLowerCase().includes(q)),
  )

  const selectClass =
    'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none'

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight">Course catalog</h1>
      <p className="mt-3 text-slate-600">Every course across both tracks.</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <input
          type="search"
          placeholder="Search courses"
          aria-label="Search courses"
          defaultValue={params.get('q') ?? ''}
          onChange={(e) => update('q', e.target.value)}
          className={`${selectClass} min-w-56 flex-1`}
        />
        <select
          aria-label="Track"
          value={track}
          onChange={(e) => update('track', e.target.value)}
          className={selectClass}
        >
          <option value="">All tracks</option>
          {tracks.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
        <select
          aria-label="Level"
          value={level}
          onChange={(e) => update('level', e.target.value)}
          className={selectClass}
        >
          <option value="">All levels</option>
          {levels.map((l) => (
            <option key={l} value={l} className="capitalize">
              {l[0].toUpperCase() + l.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 text-slate-600">
          {courses.length === 0
            ? 'Courses are being written. Check back soon.'
            : 'No courses match.'}
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
      )}
    </div>
  )
}
