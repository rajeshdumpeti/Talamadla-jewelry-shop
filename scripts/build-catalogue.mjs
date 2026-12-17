// Usage: npm run catalogue
// Reads the original photos in images-src/jewellery/<folder>, applies scripts/catalogue-curation.json,
// writes two WebP sizes per photo to public/catalogue/ and the list the site reads to
// src/data/catalogue.manifest.json. Design numbers are kept in src/data/design-numbers.lock.json:
// a photo keeps its number forever and a number is never reused.
import sharp from 'sharp'
import { readdir, mkdir, readFile, writeFile, stat } from 'node:fs/promises'
import path from 'node:path'

const SRC = 'images-src/jewellery'
const OUT = 'public/catalogue'
const LOCK = 'src/data/design-numbers.lock.json'
const MANIFEST = 'src/data/catalogue.manifest.json'
const FIRST_NUMBER = 100
const THUMB = { w: 480, h: 720, q: 68 }
const LARGE = { w: 1200, h: 1500, q: 76 }

const cur = JSON.parse(await readFile('scripts/catalogue-curation.json', 'utf8'))
let lock = { next: FIRST_NUMBER, numbers: {} }
try { lock = JSON.parse(await readFile(LOCK, 'utf8')) } catch { /* first run */ }
await mkdir(OUT, { recursive: true })

const exists = async p => { try { return await stat(p) } catch { return null } }
const items = []
const byPos = new Map()
let made = 0

for (const [ci, cat] of cur.categories.entries()) {
  const files = (await readdir(path.join(SRC, cat.folder))).filter(f => !f.startsWith('.') && /\.(png|jpe?g|webp|avif)$/i.test(f)).sort()
  const skip = new Set(cat.exclude ?? [])
  const sheets = new Set(cat.sheets ?? [])
  for (const [i, file] of files.entries()) {
    const pos = i + 1
    if (skip.has(pos)) continue
    const key = `${cat.folder}/${file}`
    if (!lock.numbers[key]) lock.numbers[key] = lock.next++
    const no = lock.numbers[key]
    const input = path.join(SRC, cat.folder, file)
    const tOut = path.join(OUT, `${no}-t.webp`), mOut = path.join(OUT, `${no}-m.webp`)
    const [srcStat, tStat, mStat] = await Promise.all([stat(input), exists(tOut), exists(mOut)])
    let color = '#2a0e15', tw, th, mw, mh
    const base = () => sharp(input, { failOn: 'none' }).rotate()
    if (!tStat || !mStat || tStat.mtimeMs < srcStat.mtimeMs) {
      const t = await base().resize({ width: THUMB.w, height: THUMB.h, fit: 'inside', withoutEnlargement: true }).webp({ quality: THUMB.q }).toFile(tOut)
      const m = await base().resize({ width: LARGE.w, height: LARGE.h, fit: 'inside', withoutEnlargement: true }).webp({ quality: LARGE.q }).toFile(mOut)
      tw = t.width; th = t.height; mw = m.width; mh = m.height
      made++
    }
    const tm = await sharp(tOut).metadata(); tw = tm.width; th = tm.height
    const mm = await sharp(mOut).metadata(); mw = mm.width; mh = mm.height
    const px = await sharp(tOut).resize(1, 1).raw().toBuffer()
    color = '#' + [...px.slice(0, 3)].map(v => Math.round(v * 0.55).toString(16).padStart(2, '0')).join('')
    const item = { no, c: ci, w: tw, h: th, mw, mh, col: color }
    if (sheets.has(pos)) item.s = 1
    items.push(item)
    byPos.set(`${cat.folder}:${pos}`, no)
  }
  console.log(cat.folder.padEnd(22), 'kept', items.filter(x => x.c === ci).length, 'of', files.length)
}

const pick = list => list.map(([folder, pos]) => byPos.get(`${folder}:${pos}`)).filter(Boolean)
items.sort((a, b) => a.no - b.no)
const manifest = {
  categories: cur.categories.map(({ slug, en, te, blurb }) => ({ slug, en, te, blurb })),
  featured: pick(cur.featured),
  new: pick(cur.new),
  items,
}
await writeFile(MANIFEST, JSON.stringify(manifest) + '\n')
await writeFile(LOCK, JSON.stringify(lock, null, 1) + '\n')
console.log(`\n${items.length} designs, numbers ${items[0].no} to ${items.at(-1).no}. Converted ${made} new photos.`)
