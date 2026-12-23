import { useSyncExternalStore } from 'react'
import { whatsappHref, hello } from '../data/business'

/**
 * New Year offer: no making charges on gold and silver, 1 to 15 January 2027, India time.
 * Customers see it only when `approved` is true, and only between the dates below.
 * To see it before then, open the site with ?newyear=preview (and ?newyear=off to stop).
 */
export const newYearOffer = {
  /** Waiting for approval. Set to true to let it start on 1 January; set back to false to stop it. */
  approved: false,
  start: Date.parse('2027-01-01T00:00:00+05:30'),
  /** The first moment after the offer, so 15 January is included in full. */
  end: Date.parse('2027-01-16T00:00:00+05:30'),
}

const DAY = 86_400_000
const PREVIEW_KEY = 'tvs-newyear-preview'
const SEEN_KEY = 'tvs-newyear-seen'

function readPreview() {
  try {
    const p = new URLSearchParams(location.search).get('newyear')
    if (p === 'preview') sessionStorage.setItem(PREVIEW_KEY, '1')
    if (p === 'off') sessionStorage.removeItem(PREVIEW_KEY)
    return sessionStorage.getItem(PREVIEW_KEY) === '1'
  } catch { return false }
}
/** Read once, when the page opens. */
export const isPreview = readPreview()

export function isOfferActive(now = Date.now()) {
  if (now >= newYearOffer.end) return false
  return isPreview || (newYearOffer.approved && now >= newYearOffer.start)
}

/** Days left, counting today: 1 on 15 January. */
const daysLeft = () => (isOfferActive() ? Math.ceil((newYearOffer.end - Date.now()) / DAY) : 0)

// Checked every minute, so a page left open still starts, counts down and ends on time.
function subscribe(cb: () => void) {
  const id = setInterval(cb, 60_000)
  document.addEventListener('visibilitychange', cb)
  return () => { clearInterval(id); document.removeEventListener('visibilitychange', cb) }
}
/** 0 when the offer is not running. */
export const useOfferDaysLeft = () => useSyncExternalStore(subscribe, daysLeft)

// The popup opens by itself once per day (India time) for each visitor.
const today = () => new Date(Date.now() + 5.5 * 3_600_000).toISOString().slice(0, 10)
export function seenToday() {
  if (isPreview) return false
  try { return localStorage.getItem(SEEN_KEY) === today() } catch { return false }
}
export function markSeen() {
  if (isPreview) return
  try { localStorage.setItem(SEEN_KEY, today()) } catch { /* storage unavailable */ }
}

/** Added to WhatsApp enquiries while the offer runs, so the shop knows why the customer is writing. */
export const offerNote = () => (isOfferActive() ? '\n\nI would like the New Year offer: no making charges, 1 to 15 January.' : '')

export const offerWhatsappHref = whatsappHref(`${hello}, Happy New Year! I would like to know more about your New Year offer: no making charges on gold and silver jewellery, 1 to 15 January.`)

const en = {
  greeting: 'Happy New Year',
  offer: 'No making charges',
  scope: 'on all gold and silver jewellery, 1\u00a0to\u00a015\u00a0January',
  whatsapp: 'WhatsApp for this offer', call: 'Call the shop', browse: 'See designs',
  terms: 'For orders placed from 1 to 15 January 2027. Metal, stones and GST are charged as usual.',
  close: 'Close', bar: 'New Year offer: no making charges', open: 'See the offer',
  ends: 'Ends 15 Jan', left: '{n} days left', last: 'Last day today', tag: 'No making charges till 15 Jan',
}
const te: typeof en = {
  greeting: 'నూతన సంవత్సర శుభాకాంక్షలు',
  offer: 'మేకింగ్ ఛార్జీలు లేవు',
  scope: 'అన్ని బంగారం, వెండి ఆభరణాలపై, జనవరి 1 నుండి 15 వరకు',
  whatsapp: 'ఆఫర్ కోసం WhatsApp చేయండి', call: 'షాపుకు కాల్ చేయండి', browse: 'డిజైన్లు చూడండి',
  terms: '2027 జనవరి 1 నుండి 15 వరకు ఇచ్చే ఆర్డర్లకు వర్తిస్తుంది. లోహం, రాళ్ల ధర మరియు GST మామూలుగానే ఉంటాయి.',
  close: 'మూసివేయండి', bar: 'న్యూ ఇయర్ ఆఫర్: మేకింగ్ ఛార్జీలు లేవు', open: 'ఆఫర్ చూడండి',
  ends: 'జనవరి 15 వరకు', left: 'ఇంకా {n} రోజులు', last: 'ఈ రోజే చివరి రోజు', tag: 'జనవరి 15 వరకు మేకింగ్ ఛార్జీలు లేవు',
}
export const offerText = { en, te }
