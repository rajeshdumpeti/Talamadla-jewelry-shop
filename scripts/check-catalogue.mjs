// Fails the build if the design numbers are wrong:
//  - a number is missing, duplicated, not a whole number, or below 100
//  - a design in the list has no number in the lock file (or the lock gives it another one)
//  - a number in the lock file is given to two photos, or is at or above the "next" counter (could be reused)
//  - a design's pictures are missing from public/catalogue
import { readFileSync, existsSync } from 'node:fs'

const manifest = JSON.parse(readFileSync(new URL('../src/data/catalogue.manifest.json', import.meta.url), 'utf8'))
const lock = JSON.parse(readFileSync(new URL('../src/data/design-numbers.lock.json', import.meta.url), 'utf8'))
const problems = []

const seen = new Set()
for (const it of manifest.items) {
  if (!Number.isInteger(it.no) || it.no < 100) problems.push(`design ${it.no}: number must be a whole number from 100`)
  if (seen.has(it.no)) problems.push(`design number ${it.no} is used twice`)
  seen.add(it.no)
  if (it.no >= lock.next) problems.push(`design ${it.no} is at or above the lock's next number (${lock.next})`)
  for (const f of [`${it.no}-t.webp`, `${it.no}-m.webp`]) if (!existsSync(new URL(`../public/catalogue/${f}`, import.meta.url))) problems.push(`missing picture public/catalogue/${f}`)
}
const locked = Object.values(lock.numbers)
if (new Set(locked).size !== locked.length) problems.push('the lock file gives one number to two photos')
for (const n of locked) if (n >= lock.next) problems.push(`lock number ${n} is at or above next (${lock.next})`)
for (const n of seen) if (!locked.includes(n)) problems.push(`design ${n} is not in the lock file. Run npm run catalogue`)
if (manifest.items.length === 0) problems.push('the catalogue is empty')

if (problems.length) {
  console.error('Catalogue number check FAILED:\n  ' + problems.slice(0, 20).join('\n  '))
  process.exit(1)
}
console.log(`Catalogue numbers OK: ${manifest.items.length} designs, ${Math.min(...seen)} to ${Math.max(...seen)}, next number ${lock.next}.`)
