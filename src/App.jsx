import { useEffect, useMemo, useState } from 'react'
import { mainArtwork, galleryArtworks } from './galleryData.js'
import Hero from './components/Hero.jsx'
import GalleryCard from './components/GalleryCard.jsx'
import Lightbox from './components/Lightbox.jsx'
import Sparkles from './components/Sparkles.jsx'
import CursorTrail from './components/CursorTrail.jsx'
import About from './components/About.jsx'
import BackToTop from './components/BackToTop.jsx'
import FloatingNav from './components/FloatingNav.jsx'
import FooterSignature from './components/FooterSignature.jsx'

// Cuántas obras se muestran antes del botón "ver más" (2 filas de 3).
const VISIBLE_LIMIT = 6

export default function App() {
  const [activeIndex, setActiveIndex] = useState(null)
  const [filter, setFilter] = useState(null)
  const [expanded, setExpanded] = useState(false)

  // Lista completa para navegar dentro del lightbox (MAIN incluida de primera).
  const allOpenable = [mainArtwork, ...galleryArtworks].filter(Boolean)

  // Etiquetas que aparecen en al menos dos obras (para no saturar los filtros).
  const filterTags = useMemo(() => {
    const counts = {}
    galleryArtworks.forEach((a) =>
      a.tags.forEach((t) => {
        counts[t] = (counts[t] || 0) + 1
      }),
    )
    return Object.keys(counts).filter((t) => counts[t] >= 2)
  }, [])

  const filteredArtworks = filter
    ? galleryArtworks.filter((a) => a.tags.includes(filter))
    : galleryArtworks
  const shownArtworks = expanded
    ? filteredArtworks
    : filteredArtworks.slice(0, VISIBLE_LIMIT)
  const hiddenCount = filteredArtworks.length - shownArtworks.length

  const pickFilter = (tag) => {
    setFilter(tag)
    setExpanded(false)
  }

  const toggleExpanded = () => {
    if (expanded) {
      document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth' })
    }
    setExpanded((e) => !e)
  }

  const openByArtwork = (artwork) => {
    const idx = allOpenable.findIndex((a) => a.id === artwork.id)
    setActiveIndex(idx)
  }

  const close = () => setActiveIndex(null)
  const next = () => setActiveIndex((i) => (i + 1) % allOpenable.length)
  const prev = () =>
    setActiveIndex((i) => (i - 1 + allOpenable.length) % allOpenable.length)

  // Bloquea el scroll del fondo cuando el lightbox está abierto.
  useEffect(() => {
    document.body.style.overflow = activeIndex !== null ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [activeIndex])

  return (
    <div className="app">
      <Sparkles />
      <CursorTrail />
      <FloatingNav />

      <Hero artwork={mainArtwork} onOpen={openByArtwork} />

      <main className="gallery-section" id="galeria">
        <header className="gallery-heading reveal">
          <span className="eyebrow">mi colección</span>
          <h2>Galería de Obras</h2>
          <p>
            Cada ilustración guarda una pequeña historia. Filtra por lo que te
            llame, elige tu favorita y descubre qué quise contar en cada trazo. ✨
          </p>

          <div className="filter-chips" role="group" aria-label="Filtrar obras por etiqueta">
            <button
              className={`chip ${filter === null ? 'is-active' : ''}`}
              onClick={() => pickFilter(null)}
            >
              todas
            </button>
            {filterTags.map((tag) => (
              <button
                key={tag}
                className={`chip ${filter === tag ? 'is-active' : ''}`}
                onClick={() => pickFilter(filter === tag ? null : tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </header>

        <div className="gallery-grid" key={filter ?? 'todas'}>
          {shownArtworks.map((artwork, i) => (
            <GalleryCard
              key={artwork.id}
              artwork={artwork}
              index={i}
              onOpen={() => openByArtwork(artwork)}
            />
          ))}
        </div>

        {(hiddenCount > 0 || expanded) && (
          <div className="gallery-more">
            <button className="btn-more" onClick={toggleExpanded}>
              {expanded ? (
                <>Mostrar menos ✦</>
              ) : (
                <>
                  Ver más obras ✨
                  <span className="more-count">+{hiddenCount}</span>
                </>
              )}
            </button>
          </div>
        )}
      </main>

      <About />

      <footer className="site-footer">
        <FooterSignature />
        <p className="footer-soft">
          <a
            href="https://www.instagram.com/emy_klover"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-ig"
          >
            @emy_klover en Instagram
          </a>{' '}
          · ilustración digital
        </p>
      </footer>

      <BackToTop />

      {activeIndex !== null && (
        <Lightbox
          artwork={allOpenable[activeIndex]}
          index={activeIndex}
          total={allOpenable.length}
          onClose={close}
          onNext={next}
          onPrev={prev}
        />
      )}
    </div>
  )
}
