import { useEffect, useRef } from 'react'

const GLYPHS = ['✦', '✧', '·', '✶']

// Estela de destellos que sigue al cursor. Al moverse deja un rastro, y
// al quedarse quieto sigue soltando estrellitas suaves, como si respirara.
// Solo en dispositivos con mouse y respetando prefers-reduced-motion.
export default function CursorTrail() {
  const containerRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const container = containerRef.current
    if (!container) return

    const spawn = (x, y, { spread, minSize, maxSize, soft }) => {
      const s = document.createElement('span')
      s.className = `trail-sparkle ${soft ? 'is-soft' : ''}`
      s.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      s.style.left = `${x + (Math.random() * spread * 2 - spread)}px`
      s.style.top = `${y + (Math.random() * spread * 2 - spread)}px`
      s.style.fontSize = `${minSize + Math.random() * (maxSize - minSize)}px`
      s.style.setProperty('--drift-x', `${(Math.random() * 32 - 16).toFixed(0)}px`)
      container.appendChild(s)
      setTimeout(() => s.remove(), soft ? 1450 : 950)
    }

    let last = 0
    const pos = { x: null, y: null }

    const onMove = (e) => {
      pos.x = e.clientX
      pos.y = e.clientY
      const now = performance.now()
      if (now - last < 50) return // throttle: máx ~20 destellos/segundo
      last = now
      spawn(e.clientX, e.clientY, { spread: 9, minSize: 8, maxSize: 16, soft: false })
    }

    // Emisión tenue mientras el cursor está quieto (y visible en la página).
    const idleTimer = setInterval(() => {
      if (pos.x === null || document.hidden) return
      // Si se movió hace muy poco, la estela normal ya está trabajando.
      if (performance.now() - last < 450) return
      spawn(pos.x, pos.y, { spread: 22, minSize: 9, maxSize: 16, soft: true })
    }, 480)

    const onLeave = () => {
      pos.x = null
      pos.y = null
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      clearInterval(idleTimer)
    }
  }, [])

  return <div ref={containerRef} className="cursor-trail" aria-hidden="true" />
}
