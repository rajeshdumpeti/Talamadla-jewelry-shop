import { useEffect, useState } from 'react'

export type Rates = { updated: string | null; gold24: number | null; gold22: number | null; silver: number | null }
const EMPTY: Rates = { updated: null, gold24: null, gold22: null, silver: null }
const MAX_AGE_DAYS = 7
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : null)

/** Loads public/rates.json. Rates older than a week are ignored so stale prices are never shown. */
export function useRates() {
  const [rates, setRates] = useState<Rates>(EMPTY)
  useEffect(() => {
    let alive = true
    fetch(`${import.meta.env.BASE_URL}rates.json?v=${new Date().toISOString().slice(0, 13)}`)
      .then(r => (r.ok ? r.json() : EMPTY))
      .then(j => {
        if (!alive) return
        const updated = typeof j.updated === 'string' ? j.updated : null
        const age = updated ? (Date.now() - new Date(updated).getTime()) / 86_400_000 : Infinity
        if (!(age <= MAX_AGE_DAYS)) return setRates(EMPTY)
        setRates({ updated, gold24: num(j.gold24), gold22: num(j.gold22), silver: num(j.silver) })
      })
      .catch(() => alive && setRates(EMPTY))
    return () => { alive = false }
  }, [])
  const any = rates.gold24 !== null || rates.gold22 !== null || rates.silver !== null
  return { rates, any }
}
