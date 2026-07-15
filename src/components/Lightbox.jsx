import { useEffect, useRef } from 'react'

// Destellos dorados que parpadean alrededor de la obra especial.
const TWINKLES = [
  { left: '9%', top: '14%', size: 16, delay: '0s', dur: '2.8s' },
  { left: '87%', top: '20%', size: 12, delay: '0.6s', dur: '3.4s' },
  { left: '7%', top: '76%', size: 13, delay: '1.1s', dur: '3s' },
  { left: '88%', top: '70%', size: 17, delay: '0.3s', dur: '2.6s' },
  { left: '78%', top: '46%', size: 10, delay: '1.6s', dur: '3.2s' },
  { left: '14%', top: '44%', size: 11, delay: '2s', dur: '2.9s' },
]

export default function Lightbox({ artwork, index, total, onClose, onNext, onPrev }) {
  const panelRef = useRef(null)
  const touchX = useRef(null)

  // Navegación por teclado: Esc cierra, flechas navegan, Tab queda atrapado.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNext()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'Tab') {
        const focusables = panelRef.current?.querySelectorAll('button, a[href]')
        if (!focusables?.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onNext, onPrev])

  // Al abrir, mueve el foco dentro del diálogo (accesibilidad).
  useEffect(() => {
    panelRef.current?.querySelector('.lb-close')?.focus()
  }, [])

  // Swipe en móvil para cambiar de obra.
  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const delta = e.changedTouches[0].clientX - touchX.current
    if (delta > 48) onPrev()
    if (delta < -48) onNext()
    touchX.current = null
  }

  return (
    <div
      className="lightbox"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={artwork.title}
    >
      <div
        className={`lightbox-panel ${artwork.special ? 'is-special' : ''}`}
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <button className="lb-close" onClick={onClose} aria-label="Cerrar">
          ✕
        </button>

        <button className="lb-nav lb-prev" onClick={onPrev} aria-label="Anterior">
          ‹
        </button>

        <div className="lb-media" key={`media-${artwork.id}`}>
          {artwork.special && <span className="special-badge">★ obra especial</span>}
          {artwork.special &&
            TWINKLES.map((t, i) => (
              <span
                key={i}
                className="lb-twinkle"
                aria-hidden="true"
                style={{
                  left: t.left,
                  top: t.top,
                  '--size': `${t.size}px`,
                  '--delay': t.delay,
                  '--dur': t.dur,
                }}
              >
                ✦
              </span>
            ))}
          <img src={artwork.src} alt={artwork.title} />
        </div>

        <div className="lb-content" key={`content-${artwork.id}`}>
          <span className="eyebrow">
            {artwork.special ? 'la obra más querida de emy ★' : 'obra de emy clover'}
          </span>
          <h2>{artwork.title}</h2>
          {artwork.quote && <p className="lb-quote">{artwork.quote}</p>}
          <div className="card-tags">
            {artwork.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
          <p className="lb-description">{artwork.description}</p>
          <span className="lb-counter" aria-label={`Obra ${index + 1} de ${total}`}>
            {index + 1} · {total}
          </span>
        </div>

        <button className="lb-nav lb-next" onClick={onNext} aria-label="Siguiente">
          ›
        </button>
      </div>
    </div>
  )
}
