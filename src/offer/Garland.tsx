/** A marigold and mango-leaf garland, like the ones hung over a doorway on a festival day. */
const SWAGS = 3, W = 360, SPAN = W / SWAGS, BEADS = 9
const tones = [['#e8741a', '#f79a2b', '#b9510f'], ['#f5a11c', '#ffc94f', '#c97a0c']]

function Marigold({ x, y, r, tone }: { x: number; y: number; r: number; tone: number }) {
  const [base, light, dark] = tones[tone]
  return (
    <g transform={`translate(${x} ${y})`} fill="none">
      <circle r={r * 0.8} fill={dark} />
      <circle r={r * 0.82} stroke={base} strokeWidth={r * 0.42} strokeDasharray={`${r * 0.44} ${r * 0.07}`} />
      <circle r={r * 0.48} stroke={light} strokeWidth={r * 0.36} strokeDasharray={`${r * 0.32} ${r * 0.06}`} />
      <circle r={r * 0.24} fill={base} />
    </g>
  )
}
const Leaf = ({ x, y, a }: { x: number; y: number; a: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d="M0 0C7 8 7 22 0 34C-7 22-7 8 0 0Z" fill="#3f7a3a" />
    <path d="M0 3V29" stroke="#8fbf6a" strokeWidth="0.8" />
  </g>
)

export function Garland({ className }: { className?: string }) {
  const joins = Array.from({ length: SWAGS + 1 }, (_, i) => i * SPAN)
  return (
    <svg viewBox={`0 0 ${W} 58`} className={className} aria-hidden>
      {joins.map(x => <g key={x}><Leaf x={x} y={9} a={24} /><Leaf x={x} y={9} a={-24} /><Leaf x={x} y={11} a={0} /></g>)}
      {joins.slice(0, -1).flatMap((x0, s) => Array.from({ length: BEADS }, (_, i) => {
        const u = (i + 1) / (BEADS + 1)
        return <Marigold key={`${s}-${i}`} x={x0 + u * SPAN} y={8 + 4 * 24 * u * (1 - u)} r={7} tone={i % 2} />
      }))}
      {joins.map(x => <Marigold key={x} x={x} y={9} r={10} tone={0} />)}
    </svg>
  )
}
