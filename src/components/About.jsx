import { useEffect, useRef, useState } from 'react'
import { aboutImages } from '../galleryData.js'

const FACTS = [
  { icon: '🍀', label: 'Nombre en redes', value: '@emy_clover' },
  { icon: '🎂', label: 'Edad', value: '21 años' },
  { icon: '⚖️', label: 'Signo', value: 'Libra ♎ (22/10)' },
  { icon: '📏', label: 'Estatura', value: '1.60 m' },
  { icon: '🎨', label: 'Medio', value: 'Ilustración digital' },
]

const LOVES = ['Gatos 🐈', 'One Piece', 'BTS 💜', 'Mangas', 'Tejer', 'Mandarinas', 'Comida']
const NOPES = ['Películas de terror', 'Piña', 'El calor', 'Leche', 'Mosquitos']

// Garabatos decorativos flotando alrededor de la foto.
const DOODLES = [
  { glyph: '✦', cls: 'd1' },
  { glyph: '🐈', cls: 'd2' },
  { glyph: '🧶', cls: 'd3' },
  { glyph: '✧', cls: 'd4' },
  { glyph: '🍊', cls: 'd5' },
]

export default function About() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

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
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="about-section" id="sobre-la-artista" ref={ref}>
      <div className={`about-inner ${visible ? 'is-visible' : ''}`}>
        <div className="about-portraits">
          {DOODLES.map((d) => (
            <span key={d.cls} className={`doodle ${d.cls}`} aria-hidden="true">
              {d.glyph}
            </span>
          ))}
          <figure className="about-photo">
            <span className="tape tape-l" aria-hidden="true" />
            <span className="tape tape-r" aria-hidden="true" />
            <img src={aboutImages.photo} alt="Foto de Emy, la artista" loading="lazy" />
            <figcaption>la persona detrás del arte</figcaption>
          </figure>
          <figure className="about-avatar">
            <img src={aboutImages.avatar} alt="Avatar de emy_clover en redes" loading="lazy" />
            <span className="avatar-tag">mi avatar en redes ✨</span>
          </figure>
        </div>

        <div className="about-text">
          <span className="eyebrow stagger" style={{ '--i': 0 }}>sobre mí</span>
          <h2 className="stagger" style={{ '--i': 1 }}>Hola, soy Emy 💜</h2>

          <p className="stagger" style={{ '--i': 2 }}>
            Me conocen en redes como <strong>emy_clover</strong>. Soy una ilustradora
            de 21 años que dibuja como quien escribe un diario: con honestidad, ternura
            y muchísimo color. Mi trabajo vive en tonos suaves y cálidos, con retratos
            llenos de expresión donde cada mirada guarda una historia.
          </p>
          <p className="stagger" style={{ '--i': 3 }}>
            Me encanta dar vida a personajes: desde fanarts de mis mundos favoritos
            —<em>One Piece</em> (Sanji tiene un lugar especial), héroes de cómic y la
            energía de <em>BTS</em>— hasta retratos originales con paletas estudiadas al
            detalle. En mi arte siempre se cuela algo de lo que amo: un gato asomándose,
            un momento cozy de hoodie y antojos, o el orgullo de mis raíces en piezas
            conmemorativas. También me animo a lo más íntimo: bocetos a lápiz, sueltos
            e imperfectos, donde la línea que duda dice tanto como el dibujo terminado.
          </p>
          <p className="stagger" style={{ '--i': 4 }}>
            Soy Libra de corazón, amante de los gatos, los mangas, las mandarinas y de
            tejer en las tardes. Cada ilustración es un pedacito de mí: convierto mis
            afectos en arte.
          </p>

          <blockquote className="about-quote stagger" style={{ '--i': 5 }}>
            «Dibujo lo que quiero y lo hago con el alma.» 🌙
          </blockquote>

          <ul className="about-facts">
            {FACTS.map((f, i) => (
              <li key={f.label} className="stagger" style={{ '--i': 6 + i }}>
                <span className="fact-icon" aria-hidden="true">{f.icon}</span>
                <span className="fact-label">{f.label}</span>
                <span className="fact-value">{f.value}</span>
              </li>
            ))}
          </ul>

          <div className="about-likes">
            <div className="likes-block stagger" style={{ '--i': 11 }}>
              <h4>Me encanta</h4>
              <div className="card-tags">
                {LOVES.map((t) => (
                  <span key={t} className="tag tag-love">{t}</span>
                ))}
              </div>
            </div>
            <div className="likes-block stagger" style={{ '--i': 12 }}>
              <h4>No tanto…</h4>
              <div className="card-tags">
                {NOPES.map((t) => (
                  <span key={t} className="tag tag-nope">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <a
            className="ig-link stagger"
            style={{ '--i': 13 }}
            href="https://www.instagram.com/emy_klover"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg className="ig-icon" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.6" cy="6.4" r="1.3" fill="currentColor" stroke="none" />
            </svg>
            Sígueme en Instagram
            <span className="ig-handle">@emy_klover</span>
          </a>
        </div>
      </div>
    </section>
  )
}
