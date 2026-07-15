// Cargamos todas las imágenes de la carpeta /img de forma automática.
// Vite las resuelve a URLs optimizadas en build y en dev.
const modules = import.meta.glob('../img/*.{png,jpg,jpeg,webp,gif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

// Mapa { 'MAIN.webp': url, '685d92f9-...webp': url, ... }
const urlByName = Object.fromEntries(
  Object.entries(modules).map(([path, url]) => [path.split('/').pop(), url]),
)

// Cada obra tiene título, una frase destacada (quote) y su historia,
// contada en la voz de Emy. ✨
const meta = {
  'MAIN.webp': {
    title: 'Noche de Anime (chisme)',
    quote: '«Ver anime siempre fue la excusa; lo importante era el chisme.»',
    description:
      'Dos pantallas encendidas a medianoche, dos amigos y los gatos colándose a cuadro. Esta pieza guarda esas noches en las que la maratón se pausa sola porque la plática se pone mejor que el capítulo. La dibujé para no olvidar nunca que hay amistades que se sienten como hogar. 💜',
    tags: ['amistad', 'cómic', 'especial'],
  },
  '0411dc1f-b7f2-4353-b3b6-11e0d7c6755b.webp': {
    title: 'Meet the Artist',
    quote: '«Dibujo lo que amo — y esto es todo lo que amo.»',
    description:
      'Mi carta de presentación en forma de dibujo: Libra, 21 años, gatos, mandarinas, One Piece, mangas y BTS. Me dibujé cargando todo lo que me hace feliz, como quien abre la mochila y enseña sus tesoros. La piña y los mosquitos, por supuesto, se quedaron fuera de la lista.',
    tags: ['retrato', 'ficha', 'personal'],
  },
  '685d92f9-4ffe-49c2-b4d4-bc0caa2ced54.webp': {
    title: 'Suave como un Boceto',
    quote: '«La línea que duda también dice la verdad.»',
    description:
      'Un estudio a lápiz en rosados suaves, donde una chica y su gatita comparten la misma melena despeinada. Quise quedarme en el boceto a propósito: en el trazo suelto, en el cabello que cae libre, en la belleza de lo inacabado. A veces lo más honesto es lo que nunca se termina de pulir.',
    tags: ['boceto', 'lineart', 'gatos'],
  },
  'd57b4fd6-f4e2-4927-a527-94e54a054ca1.webp': {
    title: 'Mirada de Invierno',
    quote: '«Hay miradas que son estaciones enteras.»',
    description:
      'Cabello blanco como la nieve, ojos de hielo y un verde profundo abrazando el fondo. Jugué con la temperatura del color para retratar a alguien sereno pero distante, de esos que guardan toda una historia detrás de la mirada. El colgante dorado es el único rayo de calidez — por eso brilla tanto.',
    tags: ['color', 'retrato', 'estudio'],
  },
  'e828fec1-568f-4ca7-b447-4682fb8c0478.webp': {
    title: 'Sanji entre Flores',
    quote: '«Hasta el corazón más intenso tiene su lado en flor.»',
    description:
      'Mi amado One Piece hecho fanart: Sanji en un haori floral de amarillos y celestes, elegante hasta cuando solo posa. Me gustó mezclar lo rudo del personaje con la delicadeza de las flores, porque los cocineros más intensos también saben ser tiernos. Un homenaje a uno de mis fandoms del alma.',
    tags: ['fanart', 'One Piece', 'color'],
  },
  'e02d501c-746a-4fad-9f99-9a068cfa1038.webp': {
    title: 'Mood: No Estoy de Humor',
    quote: '«Enojada por fuera, suavecita por dentro.»',
    description:
      'Ceño fruncido, mejillas encendidas y un aura gris de puro drama. Quise capturar ese gesto adorable de quien se hace el enojado pero por dentro es todo ternura. El fondo mínimo es a propósito: aquí la expresión habla sola.',
    tags: ['retrato', 'expresión', 'character'],
  },
  '4726a8f1-9f74-4488-99c2-6ff80c6761e7.webp': {
    title: 'Pequeño Héroe',
    quote: '«La valentía también sabe sonreír.»',
    description:
      'Rizos oscuros, ojos azul cielo y una chaqueta roja con el símbolo más famoso del mundo. Dibujé la versión más joven y luminosa de un héroe para recordar que la esperanza también es un superpoder. Esa sonrisa ilumina la pieza entera — y a mí me alegra el día.',
    tags: ['fanart', 'héroe', 'color'],
  },
  '63109979-dbae-48b8-a61b-55f46c169090.webp': {
    title: 'Coca-Cola & Cozy',
    quote: '«La felicidad, a veces, es un hoodie y un antojo.»',
    description:
      'Un hoodie rojo enorme, una paleta de Coca-Cola y esa mirada de «déjame en mi mundo». Convertí un antojo cualquiera en el centro de una escena acogedora, con degradados cálidos que saben a tarde de mantita. Comodidad pura, ilustrada.',
    tags: ['cozy', 'character', 'cálido'],
  },
  'f204fac4-ae40-4553-9fd1-c38f52d993fe.webp': {
    title: 'Feliz 15 de Septiembre',
    quote: '«Hay días para llevar la identidad puesta.»',
    description:
      'Vestido blanco, pañuelo azul al cuello y la catedral de fondo entre banderines de fiesta. Esta pieza es puro orgullo y nostalgia: mi manera de celebrar mis raíces y las fiestas patrias. La pintura azul en la mejilla lo dice todo.',
    tags: ['conmemorativa', 'cultura', 'color'],
  },
  '6356d7b8-263d-4774-b603-324b87e7c7b9.webp': {
    title: 'Roronoa Zoro',
    quote: '«La fuerza más grande es la que espera en calma.»',
    description:
      'El espadachín más leal de los Sombrero de Paja, katana al hombro y esa cara de «no me hagas perder el tiempo». Volví a mi querido One Piece con verdes profundos y trazo firme, buscando su fuerza serena. Hasta en reposo se nota que está listo para cualquier batalla.',
    tags: ['fanart', 'One Piece', 'color'],
  },
  '54602f32-1c02-438a-8212-57658e9d7bc2.webp': {
    title: 'Bajo las Estrellas',
    quote: '«Un suspiro a media noche.»',
    description:
      'Un retrato suave en lilas y grises, con destellos flotando alrededor como si ella llevara su propio cielo nocturno. Buscaba esa atmósfera de mirada baja y pensamientos lejanos, tranquila como una madrugada sin prisa. Es de esas piezas que se dibujan en silencio.',
    tags: ['retrato', 'ensueño', 'color'],
  },
  'c3cd1b87-7737-41d4-8581-b3733fdaf44f.webp': {
    title: 'Mash',
    quote: '«Inexpresivo por fuera, entrañable por dentro.»',
    description:
      'Mash Burnedead sobre un amarillo vibrante: cabello azul, traje impecable y esa carita que no dice nada y lo dice todo. Me lancé al contraste fuerte para que el personaje saltara del fondo, porque también me va lo llamativo cuando el momento lo pide.',
    tags: ['fanart', 'anime', 'color'],
  },
  'ab058782-ebf9-4cbe-8349-ea0d9a3d7c81.webp': {
    title: 'Compañía Felina',
    quote: '«Todo hogar necesita un gato en el hombro.»',
    description:
      'Una chica de overol verde, su gato naranja acurrucado en el hombro y un cartel de «Wanted» guiñándole a One Piece desde la pared. Aquí se juntan dos de mis grandes amores: los gatos y mi anime favorito. Se siente como una tarde tranquila en casa — porque de ahí salió.',
    tags: ['cozy', 'gatos', 'color'],
  },
  '6badc92d-d8cf-4e50-877c-ad8032dad3b5.webp': {
    title: 'Alas de Luz',
    quote: '«La ternura también tiene halo.»',
    description:
      'Un ángel de alas enormes en cremas y dorados suaves, con la cabeza inclinada y una serenidad casi sagrada. Me atreví con una composición ambiciosa, llena de plumas y luz tenue, para dibujar la paz. Es mi pieza más etérea: pura ternura con halo.',
    tags: ['original', 'etéreo', 'color'],
  },
  'e56ff93f-ae44-4c51-b78d-8f0d017fe260.webp': {
    title: 'Risa de Estrellas',
    quote: '«Hay risas que traen su propio cielo.»',
    description:
      'Mejillas sonrojadas con estrellitas, ojos cerrados de tanto reír y un suéter rojo acogedor. Esta pieza es alegría embotellada: ese instante exacto en que la felicidad se desborda y contagia. Imposible mirarla sin sonreír de vuelta — esa era la idea.',
    tags: ['retrato', 'alegría', 'color'],
  },
  'iconrudy.webp': {
    title: 'Para una Persona Especial 💛',
    quote: '«Hay personas que se sienten como llegar a casa.»',
    description:
      'Un chico de rizos revueltos abraza a su gatito bajo una noche sembrada de luciérnagas, con una velita encendida entre los dos como un corazón que no se apaga. De todo lo que he dibujado, esta es de las piezas que más alma llevan: no es un personaje cualquiera, es alguien muy especial, y cada luz dorada del fondo es un recuerdo que guardo con cariño. Un regalo hecho a mano, con el pincel puesto justo donde late el afecto. 🌙✨',
    tags: ['amistad', 'especial', 'cozy'],
  },
}

// La obra especial: preside el hero y abre la navegación del lightbox.
const SPECIAL = 'iconrudy.webp'

// Obras destacadas: aparecen primero en la galería, en este orden.
// (Las demás siguen después, en orden alfabético.)
const FEATURED = [
  'MAIN.webp', // Noche de Anime (chisme)
  'e828fec1-568f-4ca7-b447-4682fb8c0478.webp', // Sanji entre Flores
  '6badc92d-d8cf-4e50-877c-ad8032dad3b5.webp', // Alas de Luz
  '0411dc1f-b7f2-4353-b3b6-11e0d7c6755b.webp', // Meet the Artist
  'e56ff93f-ae44-4c51-b78d-8f0d017fe260.webp', // Risa de Estrellas
  'ab058782-ebf9-4cbe-8349-ea0d9a3d7c81.webp', // Compañía Felina
  '54602f32-1c02-438a-8212-57658e9d7bc2.webp', // Bajo las Estrellas
]

// La especial va de primera; luego las destacadas; luego el resto.
const order = (name) => {
  if (name === SPECIAL) return -1
  const idx = FEATURED.indexOf(name)
  return idx === -1 ? FEATURED.length : idx
}

export const artworks = Object.keys(urlByName)
  .filter((name) => meta[name])
  .sort((a, b) => order(a) - order(b) || a.localeCompare(b))
  .map((name) => ({
    id: name,
    src: urlByName[name],
    special: name === SPECIAL,
    ...meta[name],
  }))

export const mainArtwork = artworks.find((a) => a.special)
export const galleryArtworks = artworks.filter((a) => !a.special)

// Imágenes para la sección "Sobre la artista" (no entran a la galería).
export const aboutImages = {
  photo: urlByName['Emy.webp'],
  avatar: urlByName['EMy_avatar.webp'],
}
