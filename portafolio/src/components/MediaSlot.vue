<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  // 'video' (loop mudo que solo corre en pantalla) | 'photo' (imagen con duotono)
  type: { type: String, default: 'video' },
  src: { type: String, default: '' },
  poster: { type: String, default: '' },
  label: { type: String, default: 'VIDEO' },
  code: { type: String, default: 'CH-00' },
  ratio: { type: String, default: '16 / 9' },
  rate: { type: Number, default: 1 },
})

const failed = ref(false)
const root = ref(null)
const video = ref(null)
watch(() => props.src, () => (failed.value = false))

let observer = null
let motionQuery = null
let visible = false

function sync() {
  const v = video.value
  if (!v) return
  if (visible && !motionQuery?.matches) {
    v.defaultPlaybackRate = props.rate
    v.playbackRate = props.rate
    v.play().catch(() => {})
  } else {
    v.pause()
  }
}

onMounted(() => {
  if (props.type !== 'video') return
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionQuery.addEventListener('change', sync)
  observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting
      sync()
    },
    { threshold: 0.25 },
  )
  observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  motionQuery?.removeEventListener('change', sync)
})
</script>

<template>
  <figure ref="root" class="media-slot" :class="['is-' + type, { 'has-media': src && !failed }]" :style="{ aspectRatio: ratio }">
    <template v-if="src && !failed">
      <video
        v-if="type === 'video'"
        ref="video"
        :src="src"
        :poster="poster || null"
        :preload="poster ? 'none' : 'metadata'"
        muted
        loop
        playsinline
        disablepictureinpicture
        aria-hidden="true"
        @error="failed = true"
        @loadedmetadata="sync"
      ></video>
      <template v-else>
        <img :src="src" :alt="label" loading="lazy" @error="failed = true" />
        <span class="tone" aria-hidden="true"></span>
      </template>
    </template>
    <div v-else class="placeholder" aria-hidden="true">
      <div class="static"></div>
      <span class="ph-title">NO SIGNAL</span>
      <span class="ph-label">{{ label }}</span>
    </div>
    <figcaption>
      <span>{{ code }}</span>
      <span v-if="type === 'video'" class="rec">● REC</span>
      <span v-else class="id">ID // OK</span>
    </figcaption>
    <i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>
  </figure>
</template>

<style scoped>
.media-slot {
  position: relative;
  margin: 0;
  width: 100%;
  overflow: hidden;
  background: var(--bg-2);
  border: 1px solid var(--line);
  isolation: isolate;
}

.media-slot video,
.media-slot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.media-slot video {
  filter: saturate(1.15) contrast(1.05);
}

/* Duotono: blancos -> lavanda, negros -> violeta profundo */
.is-photo.has-media {
  background: var(--lavender);
}

.is-photo img {
  filter: grayscale(1) contrast(1.15) brightness(1.05);
  mix-blend-mode: multiply;
}

.tone {
  position: absolute;
  inset: 0;
  background: linear-gradient(160deg, #2b1f55, #10303a);
  mix-blend-mode: lighten;
  pointer-events: none;
}

.media-slot::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.28) 0 1px, transparent 1px 3px);
  mix-blend-mode: multiply;
  z-index: 2;
}

.placeholder {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  text-align: center;
  gap: 6px;
  font-family: var(--mono);
  color: var(--muted);
}

.static {
  position: absolute;
  inset: -50%;
  opacity: 0.12;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  animation: static 0.4s steps(4) infinite;
  z-index: -1;
}

@keyframes static {
  0% { transform: translate(0, 0); }
  25% { transform: translate(-6%, 4%); }
  50% { transform: translate(5%, -3%); }
  75% { transform: translate(-3%, -6%); }
  100% { transform: translate(0, 0); }
}

.ph-title {
  font-family: var(--display);
  font-weight: 800;
  font-variant-numeric: lining-nums;
  font-size: clamp(1.4rem, 3vw, 2.4rem);
  letter-spacing: 0.12em;
  color: var(--red);
  text-shadow: 2px 0 var(--cyan), -2px 0 var(--red);
}

.ph-label {
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

figcaption {
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 8px;
  display: flex;
  justify-content: space-between;
  font-family: var(--mono);
  font-size: 0.7rem;
  letter-spacing: 0.15em;
  color: var(--ink);
  z-index: 3;
  text-shadow: 0 0 6px #000;
}

.rec {
  color: var(--red);
  animation: blink 1.2s steps(2) infinite;
}

.id { color: var(--green); }

@keyframes blink {
  50% { opacity: 0; }
}

.corner {
  position: absolute;
  width: 14px;
  height: 14px;
  border: 2px solid var(--cyan);
  z-index: 3;
}
.tl { top: 6px; left: 6px; border-right: 0; border-bottom: 0; }
.tr { top: 6px; right: 6px; border-left: 0; border-bottom: 0; }
.bl { bottom: 26px; left: 6px; border-right: 0; border-top: 0; }
.br { bottom: 26px; right: 6px; border-left: 0; border-top: 0; }

@media (prefers-reduced-motion: reduce) {
  .static, .rec { animation: none; }
}
</style>
