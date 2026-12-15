import { useCallback, useSyncExternalStore } from 'react'

/**
 * Lesson completion stored in localStorage as { "course/lesson": isoDate }.
 * Kept behind this small API so it can later sync to a backend account.
 */
const STORAGE_KEY = 'lp.progress.v1'

export type ProgressMap = Record<string, string>

const listeners = new Set<() => void>()
let cache: ProgressMap | null = null

function read(): ProgressMap {
  if (cache) return cache
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : {}
    cache = parsed && typeof parsed === 'object' ? (parsed as ProgressMap) : {}
  } catch {
    cache = {}
  }
  return cache
}

function write(next: ProgressMap) {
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

export function setLessonComplete(key: string, done: boolean) {
  const next = { ...read() }
  if (done) next[key] = new Date().toISOString()
  else delete next[key]
  write(next)
}

export function resetProgress() {
  write({})
}

export function exportProgress(): string {
  return JSON.stringify(read(), null, 2)
}

export function importProgress(json: string) {
  const parsed: unknown = JSON.parse(json)
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Progress file must be a JSON object.')
  }
  const clean: ProgressMap = {}
  for (const [k, v] of Object.entries(parsed)) {
    if (typeof v === 'string') clean[k] = v
  }
  write({ ...read(), ...clean })
}

export function useProgress() {
  const progress = useSyncExternalStore(subscribe, read, () => ({}) as ProgressMap)
  const isComplete = useCallback((key: string) => key in progress, [progress])
  return { progress, isComplete }
}
