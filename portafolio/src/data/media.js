// Medios del portafolio. Deja los archivos en `public/media/` con estos nombres
// (o cambia la ruta / usa una URL externa). Si un archivo no existe se
// muestra un placeholder "NO SIGNAL" automáticamente.
//
// Videos: .mp4 (H.264) mudo y corto, idealmente < 2 MB. Todos se pausan
// fuera de pantalla y no se reproducen con prefers-reduced-motion.
// Posters: primer frame en .jpg/.webp; se muestran mientras el video no corre.
export const media = {
  // Ambiente
  hero: { src: '/media/hero.mp4', poster: '/media/hero.jpg' }, //       Vertical 4/5 — ej. Akira, moto de Kaneda
  banner: { src: '/media/banner.mp4', poster: '/media/banner.jpg' }, // Franja 21/6 — ej. Blade Runner, ciudad
  contact: { src: '/media/contact.mp4', poster: '/media/contact.jpg' }, // Fondo completo — ej. Cowboy Bebop

  // Foto (Sobre mí, 1/1) — se le aplica duotono + scanlines
  photo: { src: '/media/ian.jpg' },

  // Demos de proyectos (16/10)
  project1: { src: '/media/project1.mp4', poster: '/media/project1.jpg' },
  project2: { src: '/media/project2.mp4', poster: '/media/project2.jpg' },
  project3: { src: '/media/project3.mp4', poster: '/media/project3.jpg' },
  project4: { src: '/media/project4.mp4', poster: '/media/project4.jpg' },
}
