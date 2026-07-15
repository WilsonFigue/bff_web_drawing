import useTilt from '../useTilt.js'

// Renderiza una palabra letra por letra para animarla con stagger.
const letters = (word, offset = 0) =>
  word.split('').map((ch, i) => (
    <span key={i} className="title-letter" style={{ '--i': offset + i }}>
      {ch}
    </span>
  ))

export default function Hero({ artwork, onOpen }) {
  const tilt = useTilt(7)

  if (!artwork) return null

  return (
    <section className="hero">
      <div className="hero-bg-blob blob-1" />
      <div className="hero-bg-blob blob-2" />

      <div className="hero-inner">
        <div className="hero-text">
          <span className="eyebrow hero-eyebrow">ilustración digital</span>
          <h1 className="hero-title" aria-label="Emy Clover">
            <span aria-hidden="true">{letters('Emy')}</span>{' '}
            <span className="title-accent" aria-hidden="true">
              {letters('Clover', 4)}
            </span>
          </h1>
          <p className="hero-subtitle">
            Dibujo lo que amo: personajes con alma, gatos entrometidos y
            colores que abrazan. Bienvenido a mi pequeño universo. ✨
          </p>

          <div className="hero-actions">
            <a href="#galeria" className="btn btn-primary">
              Ver la galería
            </a>
            <a href="#sobre-la-artista" className="btn btn-ghost">
              Sobre mí
            </a>
          </div>
        </div>

        <figure
          className="hero-figure"
          onClick={() => onOpen(artwork)}
          onMouseMove={tilt.onMouseMove}
          onMouseLeave={tilt.onMouseLeave}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpen(artwork)}
          aria-label={`Abrir obra especial: ${artwork.title}`}
        >
          <span className="special-badge">★ obra especial</span>
          <div className="hero-frame" ref={tilt.ref}>
            <img src={artwork.src} alt={artwork.title} loading="eager" />
            <div className="hero-shine" />
          </div>
          <figcaption className="hero-caption">{artwork.title}</figcaption>
        </figure>
      </div>

      <a href="#galeria" className="scroll-hint" aria-hidden="true">
        <span>desliza</span>
        <span className="scroll-arrow">⌄</span>
      </a>
    </section>
  )
}
