// Pequeños destellos decorativos flotando de fondo. Puramente estético.
const SPARKLES = [
  { left: '8%', top: '18%', size: 14, delay: '0s', dur: '7s', glyph: '✦' },
  { left: '22%', top: '62%', size: 9, delay: '1.4s', dur: '9s', glyph: '✧' },
  { left: '42%', top: '12%', size: 11, delay: '0.7s', dur: '8s', glyph: '✶' },
  { left: '68%', top: '28%', size: 16, delay: '2.1s', dur: '10s', glyph: '✦' },
  { left: '83%', top: '70%', size: 10, delay: '1s', dur: '7.5s', glyph: '·' },
  { left: '92%', top: '20%', size: 12, delay: '3s', dur: '9.5s', glyph: '✧' },
  { left: '55%', top: '80%', size: 8, delay: '2.6s', dur: '8.5s', glyph: '✶' },
  { left: '14%', top: '88%', size: 13, delay: '0.3s', dur: '11s', glyph: '✦' },
  { left: '33%', top: '38%', size: 7, delay: '1.8s', dur: '10.5s', glyph: '·' },
  { left: '75%', top: '52%', size: 9, delay: '0.9s', dur: '9s', glyph: '✧' },
  { left: '48%', top: '55%', size: 6, delay: '3.4s', dur: '12s', glyph: '·' },
  { left: '5%', top: '45%', size: 11, delay: '2.2s', dur: '8.5s', glyph: '✶' },
]

export default function Sparkles() {
  return (
    <div className="sparkles" aria-hidden="true">
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className="sparkle"
          style={{
            left: s.left,
            top: s.top,
            '--size': `${s.size}px`,
            '--delay': s.delay,
            '--dur': s.dur,
          }}
        >
          {s.glyph}
        </span>
      ))}
    </div>
  )
}
