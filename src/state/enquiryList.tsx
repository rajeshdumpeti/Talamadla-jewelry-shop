import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { catalogue, type CatalogueItem } from '../data/catalogue'

const KEY = 'tvs-enquiry-list'
type Ctx = { ids: string[]; items: CatalogueItem[]; has: (id: string) => boolean; toggle: (id: string) => void; remove: (id: string) => void; clear: () => void; open: boolean; setOpen: (v: boolean) => void }
const EnquiryCtx = createContext<Ctx | null>(null)

function load(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(raw) ? raw.filter((id): id is string => typeof id === 'string' && catalogue.some(c => c.id === id)) : []
  } catch { return [] }
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(load)
  const [open, setOpen] = useState(false)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(ids)) } catch { /* storage unavailable */ } }, [ids])
  const toggle = useCallback((id: string) => setIds(v => (v.includes(id) ? v.filter(x => x !== id) : [...v, id])), [])
  const remove = useCallback((id: string) => setIds(v => v.filter(x => x !== id)), [])
  const clear = useCallback(() => setIds([]), [])
  const value = useMemo<Ctx>(() => ({ ids, items: ids.map(id => catalogue.find(c => c.id === id)!).filter(Boolean), has: id => ids.includes(id), toggle, remove, clear, open, setOpen }), [ids, toggle, remove, clear, open])
  return <EnquiryCtx.Provider value={value}>{children}</EnquiryCtx.Provider>
}
export function useEnquiryList() {
  const ctx = useContext(EnquiryCtx)
  if (!ctx) throw new Error('useEnquiryList must be used inside EnquiryProvider')
  return ctx
}
