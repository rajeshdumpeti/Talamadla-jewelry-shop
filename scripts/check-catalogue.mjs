// Fails the build if any design in src/data/catalogue.ts has a missing,
// duplicate, non-integer or below-100 design number.
import { readFileSync } from 'node:fs'

const file = new URL('../src/data/catalogue.ts', import.meta.url)
const lines = readFileSync(file, 'utf8').split('\n')
const seen = new Map()
const problems = []
let designs = 0

lines.forEach((line, i) => {
  const id = line.match(/^\s*\{ id: '([^']+)'/)?.[1]
  if (!id) return
  designs++
  const raw = line.match(/\bno:\s*([^,\s}]+)/)?.[1]
  if (raw === undefined) return problems.push(`line ${i + 1}: "${id}" has no design number (no:)`)
  const no = Number(raw)
  if (!Number.isInteger(no) || no < 100) return problems.push(`line ${i + 1}: "${id}" has an invalid number "${raw}" (must be a whole number from 100)`)
  if (seen.has(no)) return problems.push(`line ${i + 1}: number ${no} is used by both "${seen.get(no)}" and "${id}"`)
  seen.set(no, id)
})

if (designs === 0) problems.push('no designs found. Did the catalogue format change?')
if (problems.length) {
  console.error('Catalogue number check FAILED:\n  ' + problems.join('\n  '))
  process.exit(1)
}
console.log(`Catalogue numbers OK: ${designs} designs, ${Math.min(...seen.keys())} to ${Math.max(...seen.keys())}.`)
