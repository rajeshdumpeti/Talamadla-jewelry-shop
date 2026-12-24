import { useCallback, useEffect, useRef, useState } from 'react'

export const MAX_PHOTOS = 5
const MAX_EDGE = 1600
const MAX_BYTES = 1_900_000 // the upload service accepts up to 2 MB

export type Photo = { id: number; url: string; state: 'uploading' | 'ready' | 'failed'; blob?: Blob; key?: string }

/** Makes a small JPEG, so it uploads quickly on mobile data. This also drops hidden details such as the location. */
async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file)
  const canvas = document.createElement('canvas')
  try {
    for (const [edge, quality] of [[MAX_EDGE, 0.82], [1280, 0.7], [1000, 0.6]]) {
      const scale = Math.min(1, edge / Math.max(bmp.width, bmp.height))
      canvas.width = Math.max(1, Math.round(bmp.width * scale))
      canvas.height = Math.max(1, Math.round(bmp.height * scale))
      const g = canvas.getContext('2d')!
      g.fillStyle = '#fff' // see-through pictures would turn black
      g.fillRect(0, 0, canvas.width, canvas.height)
      g.drawImage(bmp, 0, 0, canvas.width, canvas.height)
      const blob = await new Promise<Blob | null>(r => canvas.toBlob(r, 'image/jpeg', quality))
      if (blob && blob.size <= MAX_BYTES) return blob
    }
  } finally { bmp.close() }
  throw new Error('Photo could not be prepared')
}

async function upload(blob: Blob): Promise<string> {
  const r = await fetch('/api/photos', { method: 'POST', body: blob, headers: { 'Content-Type': 'image/jpeg' }, signal: AbortSignal.timeout(60_000) })
  if (!r.ok) throw new Error(`Upload failed: ${r.status}`)
  const { id } = (await r.json()) as { id?: string }
  if (!id) throw new Error('Upload failed')
  return id
}

/**
 * Photos for an enquiry. They upload as soon as they are picked, so that tapping Send can open WhatsApp at once:
 * phones block a chat that opens after a wait. The message then carries one link that shows all of them.
 */
export function usePhotos() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const next = useRef(0)
  const live = useRef<Photo[]>([])
  useEffect(() => { live.current = photos }, [photos])
  useEffect(() => () => live.current.forEach(p => URL.revokeObjectURL(p.url)), [])

  const patch = useCallback((id: number, change: Partial<Photo>) => setPhotos(ps => ps.map(p => (p.id === id ? { ...p, ...change } : p))), [])
  const send = useCallback(async (id: number, prepare: () => Promise<Blob>) => {
    patch(id, { state: 'uploading' })
    let blob: Blob | undefined
    try {
      blob = await prepare()
      patch(id, { state: 'ready', blob, key: await upload(blob) })
    } catch { patch(id, { state: 'failed', blob }) }
  }, [patch])

  const add = useCallback((list: FileList | null) => {
    const files = Array.from(list ?? []).filter(f => f.type.startsWith('image/')).slice(0, MAX_PHOTOS - live.current.length)
    const added = files.map((file): Photo & { file: File } => ({ id: next.current++, url: URL.createObjectURL(file), state: 'uploading', file }))
    setPhotos(ps => [...ps, ...added.map(({ id, url, state }) => ({ id, url, state }))].slice(0, MAX_PHOTOS))
    added.forEach(p => void send(p.id, () => shrink(p.file)))
  }, [send])

  const retry = useCallback((id: number) => {
    const blob = live.current.find(p => p.id === id)?.blob
    if (blob) void send(id, async () => blob)
  }, [send])

  const remove = useCallback((id: number) => {
    const gone = live.current.find(p => p.id === id)
    if (gone) URL.revokeObjectURL(gone.url)
    setPhotos(ps => ps.filter(p => p.id !== id))
  }, [])

  const keys = photos.flatMap(p => (p.state === 'ready' && p.key ? [p.key] : []))
  return {
    photos, add, retry, remove,
    full: photos.length >= MAX_PHOTOS,
    uploading: photos.some(p => p.state === 'uploading'),
    /** Address of a page that shows the uploaded photos, or null when there are none. */
    link: keys.length ? `${location.origin}/p/${keys.join('-')}` : null,
  }
}
