import { useEffect, useRef } from 'react'

const SPARKS = ['#f7e3a8', '#e6c16f', '#ffb03b', '#ff7a3d', '#f0577f', '#fff4d6']
const PETALS = ['#f5a11c', '#ffbf3f', '#e8741a', '#c4284f', '#e2557a']
const SHOW_FOR = 5.5 // seconds of new fireworks and petals; what is in the air then finishes

type Rocket = { x: number; y: number; vy: number; top: number; color: string }
type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; color: string }
type Petal = { x: number; y: number; vy: number; sway: number; phase: number; rot: number; spin: number; size: number; color: string }
const rand = (a: number, b: number) => a + Math.random() * (b - a)
const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)]

/** Fireworks and falling marigold and rose petals, drawn in code (nothing to download). Stops by itself. */
export function Fireworks() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const g = canvas?.getContext('2d')
    if (!canvas || !g || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let w = 0, h = 0
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5)
      w = innerWidth; h = innerHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    addEventListener('resize', resize)

    const small = w < 700
    let rockets: Rocket[] = [], sparks: Spark[] = [], petals: Petal[] = []
    let time = 0, last = 0, nextRocket = 0, nextPetal = 0, frame = 0

    const burst = (r: Rocket) => {
      const count = small ? 46 : 76, speed = small ? 170 : 260, second = pick(SPARKS)
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2, v = speed * (i % 3 === 0 ? rand(0.35, 0.6) : rand(0.85, 1)), max = rand(1, 1.7)
        sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: max, max, color: i % 3 === 0 ? second : r.color })
      }
    }

    const tick = (now: number) => {
      const dt = Math.min((now - (last || now)) / 1000, 0.04)
      last = now; time += dt
      g.clearRect(0, 0, w, h)

      if (time < SHOW_FOR) {
        if (time >= nextRocket) {
          // On phones the card sits at the bottom, so the bursts stay in the open sky above it.
          rockets.push({ x: rand(w * 0.12, w * 0.88), y: h * (small ? 0.5 : 1), vy: -h * (small ? 0.75 : 1.1), top: h * (small ? rand(0.08, 0.24) : rand(0.12, 0.42)), color: pick(SPARKS) })
          nextRocket = time + rand(0.28, 0.6)
        }
        if (time >= nextPetal) {
          petals.push({ x: rand(0, w), y: -20, vy: rand(70, 130), sway: rand(15, 45), phase: rand(0, 6), rot: rand(0, 6), spin: rand(-2, 2), size: rand(6, 11), color: pick(PETALS) })
          nextPetal = time + (small ? 0.16 : 0.08)
        }
      }

      g.lineCap = 'round'
      rockets = rockets.filter(r => {
        r.y += r.vy * dt
        g.globalAlpha = 0.9; g.strokeStyle = r.color; g.lineWidth = 2
        g.beginPath(); g.moveTo(r.x, r.y); g.lineTo(r.x, r.y + 16); g.stroke()
        if (r.y > r.top) return true
        burst(r); return false
      })
      const drag = Math.exp(-1.7 * dt)
      sparks = sparks.filter(s => {
        s.life -= dt
        if (s.life <= 0) return false
        s.vx *= drag; s.vy = s.vy * drag + 85 * dt
        s.x += s.vx * dt; s.y += s.vy * dt
        g.globalAlpha = Math.min(1, (s.life / s.max) * 1.4); g.strokeStyle = s.color; g.lineWidth = 2
        g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.x - s.vx * 0.06, s.y - s.vy * 0.06); g.stroke()
        return true
      })
      petals = petals.filter(p => {
        p.y += p.vy * dt; p.phase += dt * 1.8; p.rot += p.spin * dt
        if (p.y > h + 20) return false
        g.save()
        g.translate(p.x + Math.sin(p.phase) * p.sway, p.y); g.rotate(p.rot); g.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.phase)))
        g.globalAlpha = 0.95; g.fillStyle = p.color
        g.beginPath(); g.moveTo(-p.size, 0)
        g.bezierCurveTo(-p.size * 0.4, -p.size, p.size, -p.size * 0.9, p.size, 0)
        g.bezierCurveTo(p.size, p.size * 0.9, -p.size * 0.4, p.size, -p.size, 0)
        g.fill(); g.restore()
        return true
      })
      g.globalAlpha = 1
      if (time < SHOW_FOR || rockets.length || sparks.length || petals.length) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
}
