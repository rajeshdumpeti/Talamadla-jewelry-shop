/**
 * Customer photo upload. WhatsApp links cannot carry photos, so the site uploads them here and puts a
 * link in the WhatsApp message. Everything else on the site is static files and never reaches this code.
 *
 *   POST /api/photos        one JPEG in the body  ->  { id }
 *   GET  /p/<id>-<id>...    page with up to 5 photos (the link in the message)
 *   GET  /p/<id>.jpg        one photo
 *
 * Photos are kept in Workers KV and delete themselves after KEEP_DAYS.
 */
const KEEP_DAYS = 60
const MAX_BYTES = 2_000_000 // the site shrinks photos to well under this first
const MAX_PHOTOS = 5
const ID = '[a-z0-9]{14}'
const PAGE = new RegExp(`^/p/(${ID}(?:-${ID}){0,${MAX_PHOTOS - 1}})$`)
const PHOTO = new RegExp(`^/p/(${ID})\\.jpg$`)

type Env = {
  ASSETS: { fetch(request: Request): Promise<Response> }
  PHOTOS: {
    get(key: string, type: 'arrayBuffer'): Promise<ArrayBuffer | null>
    put(key: string, value: ArrayBuffer, options: { expirationTtl: number }): Promise<void>
  }
  UPLOADS: { limit(options: { key: string }): Promise<{ success: boolean }> }
}

const HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'no-referrer',
}
const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { ...HEADERS, 'Cache-Control': 'no-store' } })

/** 14 random letters and digits: too many to guess, and safe at the end of a link. */
function newId() {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
  let id = ''
  while (id.length < 14) for (const b of crypto.getRandomValues(new Uint8Array(24))) if (b < 252 && id.length < 14) id += chars[b % 36]
  return id
}

async function upload(request: Request, env: Env) {
  // Only pages of this site may upload.
  if (request.headers.get('Origin') !== new URL(request.url).origin) return json({ error: 'origin' }, 403)
  if (Number(request.headers.get('Content-Length') ?? 0) > MAX_BYTES) return json({ error: 'size' }, 413)
  const { success } = await env.UPLOADS.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'unknown' })
  if (!success) return json({ error: 'busy' }, 429)

  const photo = await request.arrayBuffer()
  if (photo.byteLength > MAX_BYTES) return json({ error: 'size' }, 413)
  // Check the file itself, not what the sender calls it. Every JPEG starts with these three bytes.
  const [a, b, c] = new Uint8Array(photo.slice(0, 3))
  if (a !== 0xff || b !== 0xd8 || c !== 0xff) return json({ error: 'type' }, 415)

  const id = newId()
  await env.PHOTOS.put(id, photo, { expirationTtl: KEEP_DAYS * 86_400 })
  return json({ id }, 201)
}

async function photo(id: string, env: Env) {
  const data = await env.PHOTOS.get(id, 'arrayBuffer')
  if (!data) return new Response('This photo is no longer available.', { status: 404, headers: { ...HEADERS, 'Cache-Control': 'no-store' } })
  return new Response(data, { headers: { ...HEADERS, 'Content-Type': 'image/jpeg', 'Cache-Control': 'private, max-age=86400' } })
}

function page(ids: string[], origin: string) {
  const title = ids.length === 1 ? 'Customer photo' : `${ids.length} customer photos`
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | Talamadla Venkaiah &amp; Sons</title>
<meta name="robots" content="noindex,nofollow">
<meta property="og:title" content="${title}"><meta property="og:description" content="Sent with an enquiry from the website">
<meta property="og:image" content="${origin}/p/${ids[0]}.jpg"><meta property="og:type" content="website">
<style>body{margin:0;background:#1f0a10;color:#f3ebdd;font:17px/1.5 system-ui,sans-serif}main{max-width:760px;margin:auto;padding:20px 16px 40px}h1{font:600 24px Georgia,serif;color:#e6c16f;margin:0 0 16px}img{display:block;width:100%;min-height:80px;border-radius:14px;margin:0 0 16px;background:#2b0f17}p{color:#cbbfb0;margin:0}</style>
</head><body><main><h1>${title}</h1>
${ids.map((id, i) => `<a href="/p/${id}.jpg"><img src="/p/${id}.jpg" alt="Photo ${i + 1}: no longer available if it does not appear"></a>`).join('\n')}
<p>Tap a photo to open it. Photos are deleted ${KEEP_DAYS} days after they are sent, so save any you want to keep.</p>
</main></body></html>`
  return new Response(html, {
    headers: {
      ...HEADERS,
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'private, max-age=300',
      'Content-Security-Policy': "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; frame-ancestors 'none'",
    },
  })
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname, origin } = new URL(request.url)
    const read = request.method === 'GET' || request.method === 'HEAD'
    try {
      if (pathname === '/api/photos') return request.method === 'POST' ? await upload(request, env) : json({ error: 'method' }, 405)
      if (pathname.startsWith('/api/')) return json({ error: 'not found' }, 404)
      if (pathname.startsWith('/p/')) {
        const one = PHOTO.exec(pathname)
        if (read && one) return await photo(one[1], env)
        const many = PAGE.exec(pathname)
        if (read && many) return page(many[1].split('-'), origin)
        return new Response('Not found', { status: 404, headers: HEADERS })
      }
    } catch (e) {
      console.error(e)
      return json({ error: 'failed' }, 500)
    }
    return env.ASSETS.fetch(request)
  },
}
