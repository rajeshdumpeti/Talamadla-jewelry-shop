// Usage: npm run images
// Put original photos in images-src/hero and images-src/catalogue (jpg/png/webp).
// Writes optimized WebP files to public/images/... with the same base name.
import sharp from 'sharp'
import { readdir, mkdir } from 'node:fs/promises'
import path from 'node:path'

const jobs = [
  { dir: 'hero', width: 1800, quality: 74 },
  { dir: 'catalogue', width: 1000, quality: 78 },
]
for (const { dir, width, quality } of jobs) {
  const src = path.join('images-src', dir)
  const out = path.join('public', 'images', dir)
  await mkdir(out, { recursive: true })
  let files = []
  try { files = await readdir(src) } catch { continue }
  for (const f of files.filter(f => /\.(png|jpe?g|webp)$/i.test(f))) {
    const base = path.parse(f).name
    await sharp(path.join(src, f)).resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(path.join(out, `${base}.webp`))
    console.log('optimized', dir, base)
  }
}
