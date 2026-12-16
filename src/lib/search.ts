import { catalogue, categories, occasions, type CatalogueItem, type DesignCategory, type Occasion } from '../data/catalogue'
import { concepts, popularSearches, type Concept } from '../data/searchSynonyms'
import { translateLabel } from '../data/labels'
import { findByNo, parseDesignNumber } from './designNo'

type Lang = 'en' | 'te'

/* ---------- text helpers ---------- */

/** Lowercase, drop punctuation and zero-width joiners, keep letters and combining marks (so Telugu stays intact). */
export const normalize = (s: string) =>
  s.toLowerCase().normalize('NFC').replace(/[​-‍﻿]/g, '').replace(/[^\p{L}\p{M}\p{N}\s]+/gu, ' ').replace(/\s+/g, ' ').trim()
const tokens = (s: string) => (normalize(s) ? normalize(s).split(' ') : [])

function lev(a: string, b: string): number {
  if (a === b) return 0
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0]; prev[0] = i
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j]
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1))
      diag = tmp
    }
  }
  return prev[b.length]
}

/** How well a typed word q matches an indexed word t, from 0 (no match) to 1 (exact). */
function wordScore(q: string, t: string): number {
  if (q === t) return 1
  if (t.startsWith(q)) return q.length >= 2 ? 0.85 : 0.4
  const allow = q.length <= 3 ? 0 : q.length <= 6 ? 1 : 2
  if (!allow) return 0
  let best = Infinity
  for (let n = q.length - 1; n <= q.length + 1; n++) if (n > 0) best = Math.min(best, lev(q, t.slice(0, n)))
  return best <= allow ? 0.7 - 0.1 * best : 0
}

/* ---------- index ---------- */

type Term = { t: string; w: number; raw: string }
const addTerms = (map: Map<string, Term>, text: string, w: number) => {
  for (const t of tokens(text)) if (!map.has(t) || map.get(t)!.w < w) map.set(t, { t, w, raw: t })
}

function conceptsFor(item: CatalogueItem, words: Set<string>): Concept[] {
  return concepts.filter(c =>
    c.category?.includes(item.category) || c.audience?.includes(item.audience) || c.occasion?.some(o => item.occasions.includes(o)) ||
    c.words.some(w => !w.includes(' ') && words.has(normalize(w))))
}

const itemIndex = catalogue.map(item => {
  const terms = new Map<string, Term>()
  const own = new Set(tokens(`${item.name} ${item.alt} ${item.description} ${item.category} ${item.audience}`))
  addTerms(terms, item.name, 3)
  addTerms(terms, item.category, 2)
  addTerms(terms, translateLabel('te', item.category), 2)
  addTerms(terms, item.audience, 1.5)
  addTerms(terms, item.occasions.join(' '), 1.5)
  for (const c of conceptsFor(item, own)) for (const w of [...c.words, ...c.te]) addTerms(terms, w, 1.6)
  addTerms(terms, `${item.alt} ${item.description}`, 1)
  return { item, terms: [...terms.values()] }
})

/** Sum of the best match for each typed word (all words must match). Returns 0 if any word has no match. */
function score(qTokens: string[], terms: Term[]): number {
  let total = 0
  for (const q of qTokens) {
    let best = 0
    for (const t of terms) { const s = wordScore(q, t.t) * t.w; if (s > best) best = s }
    if (best === 0) return 0
    total += best
  }
  return total
}

/* ---------- public API ---------- */

export function searchDesigns(query: string): { item: CatalogueItem; score: number }[] {
  // A design number ("112", "#112", "No. 112") goes straight to that design.
  const no = parseDesignNumber(query)
  if (no !== null) {
    const digits = String(no)
    const exact = findByNo(no)
    if (exact) return [{ item: exact, score: 1000 }]
    if (digits.length >= 3) return []
    // Still typing: "11" lists 110 to 119.
    return catalogue.filter(i => String(i.no).startsWith(digits)).map(item => ({ item, score: 500 - item.no / 1000 })).sort((a, b) => b.score - a.score)
  }
  const q = tokens(query)
  if (!q.length) return []
  return itemIndex
    .map(({ item, terms }) => ({ item, score: score(q, terms) }))
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
}

export type Target =
  | { kind: 'category'; category: DesignCategory }
  | { kind: 'occasion'; occasion: Occasion }
  | { kind: 'query'; query: string }

export type Topic = { id: string; type: 'category' | 'occasion' | 'topic'; label: string; target: Target; score: number; via?: string }

type TopicDef = { id: string; type: Topic['type']; target: (lang: Lang) => Target; label: (lang: Lang) => string; terms: Term[]; synonymWords: string[] }

const termsOf = (label: string[], extra: string[]): Term[] => {
  const m = new Map<string, Term>()
  label.forEach(l => addTerms(m, l, 1.2))
  extra.forEach(x => addTerms(m, x, 1))
  return [...m.values()]
}

const topicDefs: TopicDef[] = [
  ...categories.slice(1).map((c): TopicDef => {
    const linked = concepts.filter(k => k.category?.includes(c as DesignCategory))
    const syn = linked.flatMap(k => [...k.words, ...k.te])
    return { id: `cat-${c}`, type: 'category', target: () => ({ kind: 'category', category: c as DesignCategory }), label: l => translateLabel(l, c), terms: termsOf([c, translateLabel('te', c)], syn), synonymWords: syn }
  }),
  ...occasions.map((o): TopicDef => {
    const syn = concepts.filter(k => k.occasion?.includes(o)).flatMap(k => [...k.words, ...k.te])
    return { id: `occ-${o}`, type: 'occasion', target: () => ({ kind: 'occasion', occasion: o }), label: l => translateLabel(l, o), terms: termsOf([o, translateLabel('te', o)], syn), synonymWords: syn }
  }),
  ...concepts.filter(k => k.topic && !k.category).map((k): TopicDef => ({
    id: `topic-${k.key}`, type: 'topic', target: l => ({ kind: 'query', query: l === 'te' ? k.te[0] : k.words[0] }), label: l => k.label[l], terms: termsOf([k.label.en, k.label.te], [...k.words, ...k.te]), synonymWords: [...k.words, ...k.te],
  })),
]

export function searchTopics(query: string, lang: Lang, limit = 5): Topic[] {
  const q = tokens(query)
  if (!q.length) return []
  const out: Topic[] = []
  for (const d of topicDefs) {
    const s = score(q, d.terms)
    if (s <= 0) continue
    const label = d.label(lang)
    const own = new Set(tokens(`${label} ${d.id}`))
    // If the typed word only matches a synonym, show which word it matched.
    let via: string | undefined
    if (!q.every(w => [...own].some(t => wordScore(w, t) > 0))) {
      let bestS = 0
      for (const w of d.synonymWords) { const ws = Math.max(...q.map(x => wordScore(x, normalize(w)))); if (ws > bestS) { bestS = ws; via = w } }
    }
    out.push({ id: d.id, type: d.type, label, target: d.target(lang), score: s, via })
  }
  return out.sort((a, b) => b.score - a.score).slice(0, limit)
}

export const categoryTargets = (lang: Lang) => categories.slice(1).map(c => ({ category: c as DesignCategory, label: translateLabel(lang, c) }))
export const popularTargets = (lang: Lang) => popularSearches.map(p => p[lang])

/* ---------- recent searches ---------- */

const RECENT_KEY = 'tvs-recent-searches'
export function getRecent(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, 5) : []
  } catch { return [] }
}
export function addRecent(q: string): string[] {
  const text = q.trim().replace(/\s+/g, ' ')
  if (!text) return getRecent()
  const next = [text, ...getRecent().filter(r => normalize(r) !== normalize(text))].slice(0, 5)
  try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)) } catch { /* ignore */ }
  return next
}
export function clearRecent() { try { localStorage.removeItem(RECENT_KEY) } catch { /* ignore */ } }

/* ---------- URL hash ---------- */

export type CatalogueFilter = { category: DesignCategory | null; occasion: Occasion | null; query: string }
export const EMPTY_FILTER: CatalogueFilter = { category: null, occasion: null, query: '' }

export function filterToHash(f: Partial<CatalogueFilter>): string {
  const p = new URLSearchParams()
  if (f.query) p.set('q', f.query)
  if (f.category) p.set('cat', f.category)
  if (f.occasion) p.set('occ', f.occasion)
  const s = p.toString()
  return s ? `#catalogue?${s}` : '#catalogue'
}

/** Reads #catalogue?q=...&cat=...&occ=... Returns null for any other hash. */
export function hashToFilter(hash: string): CatalogueFilter | null {
  const h = decodeURIComponent(hash.startsWith('#') ? hash.slice(1) : hash)
  if (!h.startsWith('catalogue?')) return null
  const p = new URLSearchParams(h.slice('catalogue?'.length))
  const cat = p.get('cat'), occ = p.get('occ')
  return {
    query: (p.get('q') || '').slice(0, 80),
    category: categories.includes(cat as never) && cat !== 'All' ? (cat as DesignCategory) : null,
    occasion: (occasions as readonly string[]).includes(occ || '') ? (occ as Occasion) : null,
  }
}
