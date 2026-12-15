import type { Level } from '../content/types'

const styles: Record<Level, string> = {
  beginner: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  intermediate: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  advanced: 'bg-rose-50 text-rose-700 ring-rose-600/20',
}

export function LevelBadge({ level }: { level: Level }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ring-1 ring-inset ${styles[level]}`}
    >
      {level}
    </span>
  )
}
