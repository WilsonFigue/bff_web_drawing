import { useEffect, useRef, useState } from 'react'
import useTilt from '../useTilt.js'

export default function GalleryCard({ artwork, index, onOpen }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const tilt = useTilt(6)

  // Revela la tarjeta con animación cuando entra en pantalla.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.12 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <button
      ref={ref}
      className={`gallery-card ${visible ? 'is-visible' : ''}`}
      style={{ '--delay': `${(index % 3) * 90}ms` }}
      onClick={onOpen}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      aria-label={`Abrir ${artwork.title}`}
    >
      <div className="card-tilt" ref={tilt.ref}>
        <div className="card-media">
          <img src={artwork.src} alt={artwork.title} loading="lazy" />
          <div className="card-overlay">
            <span className="card-zoom">＋</span>
          </div>
        </div>
        <div className="card-info">
          <h3>{artwork.title}</h3>
          <div className="card-tags">
            {artwork.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </button>
  )
}
