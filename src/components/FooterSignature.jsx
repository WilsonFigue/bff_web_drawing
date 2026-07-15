import { useState } from 'react'

const HEART_EMOJIS = ['💜', '💛', '🤍', '✨', '🌙']

// La firma de su persona especial, con un secretito: al tocar el corazón
// llueven corazones y aparece la dedicatoria escondida. 🥚
export default function FooterSignature() {
  const [revealed, setRevealed] = useState(false)
  const [hearts, setHearts] = useState([])

  const burst = () => {
    setRevealed((r) => !r)
    const batch = Array.from({ length: 14 }, (_, i) => ({
      id: `${Date.now()}-${i}`,
      emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
      tx: Math.random() * 180 - 90,
      dur: 1.2 + Math.random() * 1.2,
      delay: Math.random() * 0.25,
      scale: 0.8 + Math.random() * 0.9,
    }))
    const ids = new Set(batch.map((b) => b.id))
    setHearts((h) => [...h, ...batch])
    setTimeout(() => setHearts((h) => h.filter((x) => !ids.has(x.id))), 2800)
  }

  return (
    <div className="footer-signature">
      <p>
        ✦ Esta galería fue hecha a mano y con cariño por una persona especial{' '}
        <button
          className="heart-btn"
          onClick={burst}
          aria-label="Un pequeño secreto"
          aria-expanded={revealed}
        >
          <span className="heart">♥</span>
          {hearts.map((h) => (
            <span
              key={h.id}
              className="burst-heart"
              style={{
                '--tx': `${h.tx}px`,
                '--dur': `${h.dur}s`,
                '--delay': `${h.delay}s`,
                '--scale': h.scale,
              }}
            >
              {h.emoji}
            </span>
          ))}
        </button>
      </p>

      <div className={`secret-note ${revealed ? 'is-open' : ''}`}>
        <p>
          Para Emy: la mejor artista del mundo. Esta galería es tuya, como
          tantas noches de anime, chisme y risas. Nunca dejes de dibujar. 💜
          — una persona especial
        </p>
      </div>
    </div>
  )
}
