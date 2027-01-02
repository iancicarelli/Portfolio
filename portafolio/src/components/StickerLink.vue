<script setup>
import { useId } from 'vue'

// Sticker redondo con texto que gira en el borde
const props = defineProps({
  href: { type: String, required: true },
  label: { type: String, required: true }, // nombre accesible
  ring: { type: String, required: true },
  shape: { type: String, default: 'seal' }, // 'seal' (círculo) | 'wave' (borde ondulado)
  external: { type: Boolean, default: false },
})

const pathId = useId()

const wave = Array.from({ length: 181 }, (_, i) => {
  const a = (i / 180) * Math.PI * 2
  const r = 95 + 4 * Math.cos(a * 18)
  return `${(100 + r * Math.cos(a)).toFixed(2)},${(100 + r * Math.sin(a)).toFixed(2)}`
}).join(' ')
</script>

<template>
  <a
    class="sticker"
    :href="href"
    :aria-label="label"
    :target="external ? '_blank' : null"
    :rel="external ? 'noreferrer' : null"
  >
    <svg class="shape" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <polygon v-if="props.shape === 'wave'" :points="wave" />
      <circle v-else cx="100" cy="100" r="97" />
    </svg>
    <svg class="ring" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <path :id="pathId" d="M100 26a74 74 0 1 1 0 148a74 74 0 1 1 0-148" fill="none" />
      <text><textPath :href="'#' + pathId" textLength="458" lengthAdjust="spacing">{{ ring }}</textPath></text>
    </svg>
    <span class="face" aria-hidden="true"><slot /></span>
  </a>
</template>

<style scoped>
.sticker {
  position: relative;
  display: grid;
  place-items: center;
  width: var(--size, 190px);
  aspect-ratio: 1;
  border-radius: 50%;
  color: #000;
  text-decoration: none;
  transform: rotate(var(--rot, 0deg));
  transition: transform 300ms cubic-bezier(0.2, 0.9, 0.3, 1.3);
}

.sticker:hover { transform: rotate(0deg) scale(1.07); }

.sticker:focus-visible {
  outline: 3px solid var(--cyan);
  outline-offset: 4px;
}

.shape,
.ring {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.shape {
  fill: var(--fill, var(--ink));
  filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.45));
}

.ring { animation: spin 22s linear infinite; }

.ring text {
  fill: #000;
  font-family: var(--mono);
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
}

.face {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 4px;
  text-align: center;
  font-family: var(--display);
  font-weight: 800;
  font-size: calc(var(--size, 190px) * 0.105);
  line-height: 1.1;
}

.face :deep(svg) {
  width: calc(var(--size, 190px) * 0.27);
  height: calc(var(--size, 190px) * 0.27);
  fill: currentColor;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .ring { animation: none; }
  .sticker { transition: none; }
}
</style>
