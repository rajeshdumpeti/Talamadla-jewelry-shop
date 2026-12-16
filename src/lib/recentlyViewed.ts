import { useEffect, useState } from 'react'

const KEY = 'tvs-recently-viewed'
const EVENT = 'tvs-viewed'
const MAX = 10

function read(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, MAX) : []
  } catch { return [] }
}

export function recordViewed(id: string) {
  const next = [id, ...read().filter(x => x !== id)].slice(0, MAX)
  try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* ignore */ }
  window.dispatchEvent(new Event(EVENT))
}

/** Design ids the visitor opened, newest first. */
export function useRecentlyViewed(): string[] {
  const [ids, setIds] = useState(read)
  useEffect(() => {
    const on = () => setIds(read())
    window.addEventListener(EVENT, on)
    window.addEventListener('storage', on)
    return () => { window.removeEventListener(EVENT, on); window.removeEventListener('storage', on) }
  }, [])
  return ids
}
