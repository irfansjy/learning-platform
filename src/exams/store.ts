import { useSyncExternalStore } from 'react'

/**
 * Exam results stored in localStorage as { "<course>" | "<course>/<module>": ExamResult }.
 * Kept separate from lesson progress (lp.progress.v1) behind this small API so a later
 * account sync can cover both.
 */
const STORAGE_KEY = 'lp.exams.v1'

export type ExamResult = {
  /** Best score as a percentage, 0-100. */
  best: number
  /** Most recent score as a percentage, 0-100. */
  last: number
  attempts: number
  /** ISO date of the most recent attempt. */
  at: string
}

export type ExamResults = Record<string, ExamResult>

const listeners = new Set<() => void>()
let cache: ExamResults | null = null

function read(): ExamResults {
  if (cache) return cache
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : {}
    cache =
      parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as ExamResults) : {}
  } catch {
    cache = {}
  }
  return cache
}

function write(next: ExamResults) {
  cache = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Storage full or disabled: keep the in-memory copy for this visit.
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cache = null
      listener()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

export function examKey(courseSlug: string, moduleSlug?: string) {
  return moduleSlug ? `${courseSlug}/${moduleSlug}` : courseSlug
}

export function recordExamResult(key: string, percent: number) {
  const prev = read()[key]
  write({
    ...read(),
    [key]: {
      best: Math.max(prev?.best ?? 0, percent),
      last: percent,
      attempts: (prev?.attempts ?? 0) + 1,
      at: new Date().toISOString(),
    },
  })
}

export function resetExamResults() {
  write({})
}

export function useExamResults() {
  return useSyncExternalStore(subscribe, read, () => ({}) as ExamResults)
}
