import { useCallback, useEffect, useRef, useState } from 'react'
import { whatsappHref } from '../data/business'

export const MAX_PHOTOS = 5
const MAX_EDGE = 1600

export type Photo = { id: number; file: File; url: string }

/** Shrinks a picked photo so it uploads quickly on a mobile connection. */
async function shrink(file: File): Promise<File> {
  try {
    const bmp = await createImageBitmap(file)
    const scale = Math.min(1, MAX_EDGE / Math.max(bmp.width, bmp.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bmp.width * scale)
    canvas.height = Math.round(bmp.height * scale)
    canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height)
    bmp.close()
    const blob = await new Promise<Blob | null>(r => canvas.toBlob(r, 'image/jpeg', 0.85))
    if (!blob) return file
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' })
  } catch {
    return file
  }
}

export function usePhotos() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [busy, setBusy] = useState(false)
  const next = useRef(0)
  const live = useRef<Photo[]>([])
  live.current = photos

  useEffect(() => () => live.current.forEach(p => URL.revokeObjectURL(p.url)), [])

  const add = useCallback(async (list: FileList | null) => {
    if (!list?.length) return
    setBusy(true)
    const room = MAX_PHOTOS - live.current.length
    const picked = Array.from(list).filter(f => f.type.startsWith('image/')).slice(0, Math.max(room, 0))
    const done = await Promise.all(picked.map(shrink))
    setPhotos(p => [...p, ...done.map(file => ({ id: next.current++, file, url: URL.createObjectURL(file) }))].slice(0, MAX_PHOTOS))
    setBusy(false)
  }, [])

  const remove = useCallback((id: number) => {
    setPhotos(p => { p.filter(x => x.id === id).forEach(x => URL.revokeObjectURL(x.url)); return p.filter(x => x.id !== id) })
  }, [])

  const clear = useCallback(() => {
    setPhotos(p => { p.forEach(x => URL.revokeObjectURL(x.url)); return [] })
  }, [])

  return { photos, busy, add, remove, clear, full: photos.length >= MAX_PHOTOS }
}

/**
 * wa.me links cannot carry attachments. On phones the share sheet can, so we hand the
 * photos and message to it and the customer picks WhatsApp. Everywhere else we open the
 * chat with the message and the customer attaches the photos there.
 * Returns true when the photos went through the share sheet.
 */
export async function sendOnWhatsApp(message: string, photos: Photo[]): Promise<boolean> {
  const files = photos.map(p => p.file)
  if (files.length && typeof navigator.canShare === 'function' && navigator.canShare({ files })) {
    try {
      await navigator.share({ files, text: message })
      return true
    } catch (e) {
      if ((e as Error).name === 'AbortError') return true // customer closed the sheet
    }
  }
  window.open(whatsappHref(message), '_blank', 'noopener,noreferrer')
  return false
}
