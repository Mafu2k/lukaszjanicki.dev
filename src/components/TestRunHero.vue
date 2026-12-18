<template>
  <header class="hero" id="top" :class="{ 'is-running': running }">
    <div class="hero-in">
      <div class="suite">
        <span class="suite-name">LukaszJanickiTest</span>
        <button type="button" class="rerun" :disabled="running" @click="run">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor" /></svg>
          {{ running ? 'Testy w toku' : 'Uruchom ponownie' }}
        </button>
      </div>

      <ol class="run" aria-label="Wyniki testów">
        <li
          v-for="(check, i) in checks"
          :key="check.id"
          class="check"
          :class="[`is-${states[i]}`, { 'check--name': i === 0 }]"
        >
          <span class="mark" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </span>
          <h1 v-if="i === 0" class="line">{{ check.text }}</h1>
          <p v-else class="line">{{ check.text }}</p>
          <span class="time">{{ times[i] }}</span>
          <span class="sr-only">{{ states[i] === 'passed' ? ', zaliczony' : ', w toku' }}</span>
        </li>
      </ol>

      <div
        class="bar"
        role="progressbar"
        aria-label="Postęp testów"
        :aria-valuenow="passed"
        aria-valuemin="0"
        :aria-valuemax="checks.length"
      >
        <span class="bar-fill" :style="{ transform: `scaleX(${passed / checks.length})` }" />
      </div>
      <p class="summary" aria-live="polite">
        <template v-if="passed === checks.length">
          {{ checks.length }} z {{ checks.length }} testów zaliczonych<template v-if="total"> w {{ total }}</template>
        </template>
        <template v-else>Uruchamiam {{ passed + 1 }} z {{ checks.length }}</template>
      </p>

      <div class="cta">
        <a :href="`mailto:${email}`" class="btn btn--primary">Napisz do mnie</a>
        <a href="#projekty" class="btn">Zobacz projekty</a>
        <a :href="github" class="btn btn--quiet" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  checks: { type: Array, required: true },
  email: { type: String, required: true },
  github: { type: String, required: true },
})

// Stan startowy to "wszystko zaliczone": tak strona wygląda w prerenderowanym
// HTML-u, dla robotów i bez JavaScriptu. Animację odpalamy dopiero w przeglądarce.
const states = ref(props.checks.map(() => 'passed'))
const times = ref(props.checks.map(() => ''))
const total = ref('')
const running = ref(false)
const passed = computed(() => states.value.filter(s => s === 'passed').length)

let timers = []
const clearTimers = () => { timers.forEach(clearTimeout); timers = [] }
const wait = ms => new Promise(resolve => timers.push(setTimeout(resolve, ms)))

const fmtMs = ms => `${Math.max(1, Math.round(ms))} ms`
const fmtS = ms => `${(ms / 1000).toFixed(2).replace('.', ',')} s`

// Czasy nie są zmyślone: to rzeczywisty czas, jaki dana linia "się wykonywała".
async function run() {
  clearTimers()
  running.value = true
  states.value = props.checks.map(() => 'pending')
  times.value = props.checks.map(() => '')
  total.value = ''
  document.documentElement.classList.remove('run-pending')

  const t0 = performance.now()
  for (let i = 0; i < props.checks.length; i++) {
    const start = performance.now()
    states.value[i] = 'running'
    await wait(i === 0 ? 420 : 260 + Math.random() * 240)
    states.value[i] = 'passed'
    times.value[i] = fmtMs(performance.now() - start)
  }
  total.value = fmtS(performance.now() - t0)
  running.value = false
}

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    document.documentElement.classList.remove('run-pending')
    return
  }
  run()
})

onBeforeUnmount(clearTimers)
</script>

<style scoped>
.hero {
  min-height: 100svh;
  display: flex;
  align-items: center;
  padding: calc(var(--header-h) + 3rem) var(--gutter) 4rem;
}

.hero-in {
  width: 100%;
  max-width: var(--max);
  margin: 0 auto;
}

.suite {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 0.8125rem;
  color: var(--muted);
}

.rerun {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.75rem;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: none;
  color: var(--text-2);
  font: inherit;
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s;
}
.rerun svg { color: var(--accent); }
.rerun:hover:not(:disabled) { color: var(--text); border-color: var(--accent); }
.rerun:disabled { cursor: progress; opacity: 0.6; }

.run {
  list-style: none;
  margin: 0;
  padding: 0;
}

.check {
  display: grid;
  grid-template-columns: var(--mark-col) minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: clamp(0.75rem, 2vw, 1.5rem);
  padding: clamp(0.6rem, 1.4vw, 1rem) 0;
  border-bottom: 1px solid var(--line);
  --mark-col: clamp(1.75rem, 3.6vw, 2.75rem);
}

.line {
  margin: 0;
  font-size: clamp(1.25rem, 3vw, 2.5rem);
  font-weight: 500;
  font-stretch: 88%;
  line-height: 1.1;
  letter-spacing: -0.015em;
  color: var(--text);
  transition: color 0.35s ease;
  text-wrap: balance;
}

.check--name .line {
  font-size: clamp(3.4rem, 20vw, 11.5rem);
  font-weight: 760;
  font-stretch: 75%;
  line-height: 0.86;
  letter-spacing: -0.035em;
  padding-bottom: 0.06em;
}

.mark {
  align-self: center;
  display: grid;
  place-items: center;
  width: var(--mark-col);
  aspect-ratio: 1;
  border-radius: 22%;
  background: var(--accent);
  color: var(--bg);
  transition: background 0.25s, box-shadow 0.25s;
}

.check--name .mark { align-self: center; }

.mark svg {
  width: 72%;
  height: 72%;
  fill: none;
  stroke: currentColor;
  stroke-width: 3.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 24;
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 0.35s ease 0.05s;
}

.time {
  font-family: var(--mono);
  font-size: 0.8125rem;
  color: var(--accent-ink);
  min-width: 4.5ch;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

/* Stany przebiegu. Ten sam wygląd przed hydratacją daje klasa .run-pending
   (style.css), którą skrypt w <head> wstawia na <html>. */
.check.is-pending .line,
.check.is-running .line { color: var(--muted-2); }

.check.is-pending .mark,
.check.is-running .mark {
  background: transparent;
  box-shadow: inset 0 0 0 2px var(--line-strong);
}

.check.is-pending .mark svg,
.check.is-running .mark svg { stroke-dashoffset: 24; }

.check.is-running .mark {
  box-shadow: inset 0 0 0 2px var(--accent);
  animation: pulse 0.7s ease-in-out infinite alternate;
}

.check.is-running .line { color: var(--text-2); }

@keyframes pulse {
  from { opacity: 0.45; }
  to { opacity: 1; }
}

/* Zielony pasek JUnita. */
.bar {
  position: relative;
  height: clamp(10px, 1.4vw, 16px);
  margin-top: clamp(1.75rem, 4vw, 3rem);
  background: var(--track);
  overflow: hidden;
}

.bar-fill {
  position: absolute;
  inset: 0;
  background: var(--accent);
  transform-origin: left center;
  transition: transform 0.45s cubic-bezier(0.3, 0.7, 0.2, 1);
}


.summary {
  margin: 0.85rem 0 0;
  font-family: var(--mono);
  font-size: 0.875rem;
  color: var(--text-2);
  min-height: 1.5em;
}


.cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: clamp(2rem, 5vw, 3.5rem);
}

@media (max-width: 640px) {
  .time { display: none; }
  .check { grid-template-columns: var(--mark-col) minmax(0, 1fr); }
  .suite-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
}

@media (prefers-reduced-motion: reduce) {
  .bar-fill, .mark, .mark svg, .line { transition: none; }
  .check.is-running .mark { animation: none; }
}
</style>
