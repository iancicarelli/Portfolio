<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

// Óvalo con filas inclinadas de clips que se desplazan sin parar.
// Todo se dibuja en un solo canvas: cada video se decodifica una vez aunque
// aparezca repetido en varias filas.
const props = defineProps({
  clips: { type: Array, required: true }, // rutas de video
  label: { type: String, default: '' },
})

const TILT = (-12 * Math.PI) / 180
const SPEED = 0.05 // anchos de óvalo por segundo

const root = ref(null)
const canvas = ref(null)
const videos = ref([])

let ctx = null
let colors = {}
let resizer = null
let observer = null
let motionQuery = null
let visible = false
let frame = 0
let last = 0
let travel = 0

const mod = (a, n) => ((a % n) + n) % n

// Recorta el video para llenar la tarjeta (como object-fit: cover)
function drawCard(video, x, y, w, h) {
  const vw = video?.videoWidth
  if (!vw || video.readyState < 2) {
    ctx.fillStyle = colors.empty
    ctx.fillRect(x, y, w, h)
    return
  }
  const vh = video.videoHeight
  const scale = Math.max(w / vw, h / vh)
  const sw = w / scale
  const sh = h / scale
  ctx.drawImage(video, (vw - sw) / 2, (vh - sh) / 2, sw, sh, x, y, w, h)
}

function draw() {
  const { width: W, height: H } = canvas.value
  if (!ctx || !W || !H) return
  const w = W * 0.44
  const h = w * 0.72
  const gap = W * 0.025
  const stepX = w + gap
  const stepY = h + gap
  const reach = Math.hypot(W, H) / 2
  const rows = Math.ceil(reach / stepY)
  const count = props.clips.length

  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.fillStyle = colors.gap
  ctx.fillRect(0, 0, W, H)
  ctx.translate(W / 2, H / 2)
  ctx.rotate(TILT)

  for (let r = -rows; r <= rows; r++) {
    const shift = travel * W * (r % 2 ? -1 : 1) + r * stepX * 0.4
    const first = Math.floor((-reach - shift) / stepX)
    const end = Math.ceil((reach - shift) / stepX)
    for (let c = first; c <= end; c++) {
      drawCard(videos.value[mod(c + r * 2, count)], c * stepX + shift, r * stepY - h / 2, w, h)
    }
  }
}

function tick(now) {
  travel += (Math.min(now - last, 100) / 1000) * SPEED
  last = now
  draw()
  frame = requestAnimationFrame(tick)
}

// Solo se mueve en pantalla y sin movimiento reducido
function sync() {
  cancelAnimationFrame(frame)
  if (visible) for (const v of videos.value) if (v.preload !== 'auto') v.preload = 'auto'
  if (visible && !motionQuery.matches) {
    videos.value.forEach((v) => v.play().catch(() => {}))
    last = performance.now()
    frame = requestAnimationFrame(tick)
  } else {
    videos.value.forEach((v) => v.pause())
    draw()
  }
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.value.width = Math.round(root.value.clientWidth * dpr)
  canvas.value.height = Math.round(root.value.clientHeight * dpr)
  draw()
}

onMounted(() => {
  ctx = canvas.value.getContext('2d')
  const css = getComputedStyle(root.value)
  colors = { gap: css.getPropertyValue('--red'), empty: css.getPropertyValue('--panel') }

  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionQuery.addEventListener('change', sync)
  resizer = new ResizeObserver(resize)
  resizer.observe(root.value)
  observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  observer.observe(root.value)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  resizer?.disconnect()
  observer?.disconnect()
  motionQuery?.removeEventListener('change', sync)
})
</script>

<template>
  <div ref="root" class="clip-wall" role="img" :aria-label="label">
    <video
      v-for="src in clips"
      :key="src"
      ref="videos"
      :src="src"
      preload="none"
      muted
      loop
      playsinline
      disablepictureinpicture
      tabindex="-1"
      @loadeddata="draw"
    ></video>
    <canvas ref="canvas"></canvas>
  </div>
</template>

<style scoped>
.clip-wall {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border-radius: 50% / 38%;
  background: var(--red);
}

canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* Fuente del canvas: debe seguir en el DOM para reproducirse en iOS */
video {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}
</style>
