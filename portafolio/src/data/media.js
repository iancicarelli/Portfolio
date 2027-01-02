// Medios del portafolio. Los clips de ambiente están en `public/Banners/` y el
// resto en `public/media/`
// (o cambia la ruta / usa una URL externa). Si un archivo no existe se
// muestra un placeholder "NO SIGNAL" automáticamente.
//
// Videos: .mp4 (H.264) mudo y corto, idealmente < 2 MB. Todos se pausan
// fuera de pantalla y no se reproducen con prefers-reduced-motion.
// Posters: primer frame en .jpg/.webp; se muestran mientras el video no corre.
export const media = {
  // Ambiente
  hero: { src: '/Banners/MrPB.mp4' },
  banner: { src: '/Banners/Blade1.mp4' },
  contact: { src: '/Banners/Akira.mp4' },

  // Óvalo de "Sobre mí": clips que se desplazan en filas.
  // city, eva y penpen son los .gif convertidos a .mp4 (pesan mucho menos)
  about: [
    '/Banners/eva.mp4',
    '/Banners/Ms2.mp4',
    '/Banners/city.mp4',
    '/Banners/Ms.mp4',
    '/Banners/penpen.mp4',
    '/Banners/Ms3.mp4',
  ],

  // Demos de proyectos (16/10)
  // Playlab: capturas del repo que se alternan solas
  project1: {
    type: 'slides',
    slides: [
      { src: '/media/playlab/portada.webp', alt: 'Portada de Playlab, una sala con cuatro máquinas de arcade' },
      { src: '/media/playlab/dino-rush.webp', alt: 'Dino Rush' },
      { src: '/media/playlab/snake-eater.webp', alt: 'Snake Eater' },
      { src: '/media/playlab/ufo-evader.webp', alt: 'UFO Evader' },
      { src: '/media/playlab/simon-gesture.webp', alt: 'Simon Gesture' },
      { src: '/media/playlab/controles.webp', alt: 'Elección entre teclado, voz y gestos' },
    ],
  },
  // Venator: capturas del repo que se alternan solas
  project2: {
    type: 'slides',
    slides: [
      { src: '/media/venator/inicio.webp', alt: 'Inicio de Venator, con el pedido en camino y el resumen de la cuenta' },
      { src: '/media/venator/pedido.webp', alt: 'Detalle de un pedido y seguimiento del envío' },
      { src: '/media/venator/suscripcion.webp', alt: 'Comparación de los planes Gratis, Premium y Ultra' },
      { src: '/media/venator/facturacion.webp', alt: 'Lista de boletas con su estado' },
      { src: '/media/venator/cuenta.webp', alt: 'Datos personales y direcciones' },
      { src: '/media/venator/movil.webp', alt: 'Inicio, pedido y suscripción en el teléfono' },
      { src: '/media/venator/acceso.webp', alt: 'Entrada a la demo con tres perfiles de ejemplo' },
    ],
  },
  project3: { src: '/media/project3.mp4', poster: '/media/project3.jpg' },
  project4: { src: '/media/project4.mp4', poster: '/media/project4.jpg' },
}
