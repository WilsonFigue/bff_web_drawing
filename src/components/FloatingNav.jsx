import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

const LINKS = [
  { href: '#inicio', label: 'Inicio', id: 'inicio' },
  { href: '#galeria', label: 'Galería', id: 'galeria' },
  { href: '#sobre-la-artista', label: 'Sobre mí', id: 'sobre-la-artista' },
]

// Pastilla de navegación flotante: siempre presente,
// marca la sección activa mientras haces scroll.
export default function FloatingNav() {
  const [active, setActive] = useState('inicio')
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'light',
  )
  const themeBtnRef = useRef(null)

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      document.documentElement.dataset.theme = next
      try {
        localStorage.setItem('emy-theme', next)
      } catch {
        // Safari en modo privado puede bloquear localStorage; el tema
        // igual cambia, solo no se recuerda entre visitas.
      }
      setTheme(next)
    }

    // Sin soporte de View Transitions (o con animaciones reducidas): cambio directo.
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduced) {
      apply()
      return
    }

    // El nuevo tema se revela como un círculo que crece desde el botón 🌙
    const rect = themeBtnRef.current?.getBoundingClientRect()
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
    const y = rect ? rect.top + rect.height / 2 : 40
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )

    const transition = document.startViewTransition(() => {
      flushSync(apply)
    })
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 850,
          easing: 'cubic-bezier(0.3, 0.7, 0.3, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      )
    })
  }

  useEffect(() => {
    const onScroll = () => {
      const about = document.getElementById('sobre-la-artista')
      const gallery = document.getElementById('galeria')
      const cut = window.innerHeight * 0.4
      if (about && about.getBoundingClientRect().top < cut) {
        setActive('sobre-la-artista')
      } else if (gallery && gallery.getBoundingClientRect().top < cut) {
        setActive('galeria')
      } else {
        setActive('inicio')
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTop = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <nav className="floating-nav" aria-label="Navegación de secciones">
      <span className="nav-emblem" aria-hidden="true">✿</span>
      {LINKS.map((l) => (
        <a
          key={l.id}
          href={l.href}
          className={`nav-link ${active === l.id ? 'is-active' : ''}`}
          onClick={l.id === 'inicio' ? goTop : undefined}
        >
          {l.label}
        </a>
      ))}
      <button
        className="theme-btn"
        ref={themeBtnRef}
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo noche'}
        title={theme === 'dark' ? 'Modo claro' : 'Modo noche'}
      >
        <span key={theme} className="theme-icon">
          {theme === 'dark' ? '☀️' : '🌙'}
        </span>
      </button>
    </nav>
  )
}
