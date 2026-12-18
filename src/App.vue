<template>
  <a href="#main" class="skip-link">Przejdź do treści</a>

  <div class="topbar" :class="{ 'topbar--solid': scrolled, 'topbar--open': menuOpen }">
    <div class="topbar-in">
      <a href="#top" class="brand" @click="menuOpen = false">Łukasz Janicki</a>

      <nav class="nav" aria-label="Sekcje strony">
        <button
          type="button"
          class="nav-toggle"
          :aria-expanded="menuOpen"
          aria-controls="nav-list"
          @click="menuOpen = !menuOpen"
        >
          {{ menuOpen ? 'Zamknij' : 'Menu' }}
        </button>
        <ul id="nav-list" class="nav-list">
          <li v-for="s in sections" :key="s.id">
            <a
              :href="`#${s.id}`"
              :aria-current="active === s.id ? 'location' : null"
              @click="menuOpen = false"
            >{{ s.label }}</a>
          </li>
        </ul>
      </nav>
    </div>
    <span class="progress" aria-hidden="true" :style="{ transform: `scaleX(${progress})` }" />
  </div>

  <TestRunHero :checks="heroChecks" :email="site.email" :github="site.github" />

  <main id="main">
    <section id="o-mnie" class="sec" aria-labelledby="o-mnie-h">
      <div class="sec-in sec-split">
        <h2 id="o-mnie-h" class="sec-title">O mnie</h2>
        <div class="sec-body">
          <div class="prose">
            <p v-for="(para, i) in about" :key="i" :class="{ lead: i === 0 }">{{ para }}</p>
          </div>

          <dl class="facts">
            <div v-for="f in facts" :key="f.label">
              <dt>{{ f.label }}</dt>
              <dd>{{ f.value }}</dd>
            </div>
          </dl>

          <h3 class="sub">Czym pracuję</h3>
          <dl class="skills">
            <div v-for="g in skills" :key="g.name" class="skill-row">
              <dt>{{ g.name }}</dt>
              <dd>
                <ul class="inline-list">
                  <li v-for="item in g.items" :key="item">{{ item }}</li>
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <section id="doswiadczenie" class="sec" aria-labelledby="doswiadczenie-h">
      <div class="sec-in sec-split">
        <h2 id="doswiadczenie-h" class="sec-title">Doświadczenie</h2>
        <ol class="sec-body xp">
          <li v-for="item in timeline" :key="item.title" class="xp-item" :class="`xp-item--${item.type}`">
            <div class="xp-when">
              <time :datetime="item.start">{{ item.period }}</time>
              <span class="xp-type">{{ typeLabels[item.type] }}</span>
            </div>
            <div class="xp-what">
              <h3 class="xp-title">{{ item.title }}</h3>
              <p class="xp-org">{{ item.org }}</p>
              <p class="xp-desc">{{ item.desc }}</p>
              <ul v-if="item.tools" class="inline-list xp-tools" aria-label="Narzędzia">
                <li v-for="t in item.tools" :key="t">{{ t }}</li>
              </ul>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section id="projekty" class="sec" aria-labelledby="projekty-h">
      <div class="sec-in">
        <div class="sec-split">
          <h2 id="projekty-h" class="sec-title">Projekty</h2>
          <p class="sec-body sec-intro">
            Cztery, które pokazałbym na rozmowie, a pod nimi cała reszta z GitHuba.
            Przy każdym projekcie z testami automatycznymi piszę, ile ich jest i co sprawdzają.
          </p>
        </div>

        <ul class="featured">
          <li v-for="p in featured" :key="p.slug" class="feat">
            <article :aria-labelledby="`p-${p.slug}`">
              <p class="feat-lang">
                <span class="dot" :style="{ background: langColor(p.lang) }" aria-hidden="true" />{{ p.lang }}
              </p>
              <h3 :id="`p-${p.slug}`" class="feat-title">{{ p.title }}</h3>
              <p class="feat-summary">{{ p.summary }}</p>
              <p class="feat-desc">{{ p.desc }}</p>
              <p v-if="p.tests" class="feat-tests">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                <span><span class="sr-only">Testy: </span>{{ p.tests }}</span>
              </p>
              <ul class="inline-list feat-tech" aria-label="Technologie">
                <li v-for="t in p.tech" :key="t">{{ t }}</li>
              </ul>
              <p class="feat-links">
                <a :href="p.link" target="_blank" rel="noopener">Kod<span class="sr-only"> projektu {{ p.title }}</span></a>
                <a v-if="p.live" :href="p.live" target="_blank" rel="noopener">Wersja na żywo<span class="sr-only"> {{ p.title }}</span></a>
              </p>
            </article>
          </li>
        </ul>

        <div class="rest">
          <div class="rest-head">
            <h3 class="sub">Pozostałe projekty</h3>
            <div class="filters" role="group" aria-label="Filtruj po języku">
              <button
                v-for="f in filters"
                :key="f"
                type="button"
                class="chip"
                :aria-pressed="activeFilter === f"
                @click="activeFilter = f"
              >{{ f }}</button>
            </div>
          </div>

          <ul class="rest-list">
            <li v-for="p in filteredRest" :key="p.slug" class="rest-item">
              <a :href="p.link" target="_blank" rel="noopener" class="rest-link">
                <span class="rest-title">{{ p.title }}</span>
                <span class="rest-summary">{{ p.summary }}</span>
                <span class="rest-meta">
                  <span class="dot" :style="{ background: langColor(p.lang) }" aria-hidden="true" />{{ p.lang }}<template v-if="p.note">, {{ p.note }}</template>
                </span>
              </a>
              <a v-if="p.live" :href="p.live" target="_blank" rel="noopener" class="rest-live">na żywo<span class="sr-only"> {{ p.title }}</span></a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section id="kontakt" class="sec sec--contact" aria-labelledby="kontakt-h">
      <div class="sec-in">
        <h2 id="kontakt-h" class="sec-title">Kontakt</h2>
        <p class="contact-lead">
          Najszybciej odpowiadam na maila. Chętnie pogadam o pracy w testach, automatyzacji albo o projekcie, który trzeba sprawdzić, zanim pójdzie na produkcję.
        </p>

        <div class="mail-row">
          <a :href="`mailto:${site.email}`" class="mail">{{ site.email }}</a>
          <button type="button" class="btn" @click="copyEmail">{{ copied ? 'Skopiowano' : 'Kopiuj adres' }}</button>
        </div>

        <dl class="contact-list">
          <div>
            <dt>Telefon</dt>
            <dd><a :href="site.phoneHref">{{ site.phone }}</a></dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd><a :href="site.linkedin" target="_blank" rel="noopener me">{{ site.linkedinHandle }}</a></dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd><a :href="site.github" target="_blank" rel="noopener me">{{ site.githubHandle }}</a></dd>
          </div>
          <div>
            <dt>Lokalizacja</dt>
            <dd>{{ site.location }}</dd>
          </div>
        </dl>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="footer-in">
      <p>© 2026 Łukasz Janicki. Kod strony jest na <a href="https://github.com/Mafu2k/portofliO" target="_blank" rel="noopener">GitHubie</a>.</p>
      <p class="consent">
        Wyrażam zgodę na przetwarzanie moich danych osobowych dla potrzeb niezbędnych do realizacji procesu rekrutacji
        zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. (RODO).
      </p>
    </div>
  </footer>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import TestRunHero from './components/TestRunHero.vue'
import { site, heroChecks, about, facts, skills, timeline, typeLabels, projects } from './data/profile'

const ALL = 'Wszystkie'

const LANG_COLORS = {
  Java: '#f0a040',
  Kotlin: '#a97bff',
  'C#': '#b77ce0',
  JavaScript: '#e8d44d',
  TypeScript: '#5b9bf0',
  Python: '#6aa6e0',
  PHP: '#9aa0e0',
  HTML: '#f0785a',
  Figma: '#c08bff',
}

const sections = [
  { id: 'o-mnie', label: 'O mnie' },
  { id: 'doswiadczenie', label: 'Doświadczenie' },
  { id: 'projekty', label: 'Projekty' },
  { id: 'kontakt', label: 'Kontakt' },
]

const featured = projects.filter(p => p.featured)
const rest = projects.filter(p => !p.featured)

const activeFilter = ref(ALL)
const filters = [ALL, ...new Set(rest.map(p => p.lang))]
const filteredRest = computed(() =>
  activeFilter.value === ALL ? rest : rest.filter(p => p.lang === activeFilter.value),
)

const langColor = lang => LANG_COLORS[lang] ?? 'var(--accent)'

const menuOpen = ref(false)
const scrolled = ref(false)
const progress = ref(0)
const active = ref('')
const copied = ref(false)

watch(menuOpen, open => {
  if (typeof document !== 'undefined') document.body.style.overflow = open ? 'hidden' : ''
})

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(site.email)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  } catch {
    window.location.href = `mailto:${site.email}`
  }
}

let frame = 0
function onScroll() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0
    scrolled.value = window.scrollY > 24
  })
}

let observer
function onKey(e) {
  if (e.key === 'Escape') menuOpen.value = false
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)

  observer = new IntersectionObserver(
    entries => {
      entries.forEach(e => { if (e.isIntersecting) active.value = e.target.id })
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  sections.forEach(s => {
    const el = document.getElementById(s.id)
    if (el) observer.observe(el)
  })

  console.log(
    '%c✓ Wszystkie testy zaliczone.%c\nSzukasz testera, który czyta też konsolę? ' + site.email,
    'color:#4af0c4;font-weight:bold;font-size:14px',
    'color:inherit',
  )
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  window.removeEventListener('keydown', onKey)
  observer?.disconnect()
})
</script>

<style scoped>
/* Górny pasek: nawigacja i postęp przewijania w formie paska testów. */
.topbar {
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  transition: background 0.3s, border-color 0.3s;
  border-bottom: 1px solid transparent;
}

.topbar--solid,
.topbar--open {
  background: rgba(13, 13, 13, 0.86);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom-color: var(--line);
}

.topbar-in {
  max-width: calc(var(--max) + 2 * var(--gutter));
  height: var(--header-h);
  margin: 0 auto;
  padding: 0 var(--gutter);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.brand {
  font-weight: 700;
  font-stretch: 80%;
  font-size: 1.125rem;
  letter-spacing: -0.01em;
  text-decoration: none;
}

.nav-list {
  display: flex;
  gap: clamp(1rem, 2.5vw, 2rem);
  list-style: none;
}

.nav-list a {
  position: relative;
  font-size: 0.9375rem;
  color: var(--text-2);
  text-decoration: none;
  padding: 0.25rem 0;
  transition: color 0.2s;
}

.nav-list a:hover,
.nav-list a[aria-current] { color: var(--text); }

.nav-list a[aria-current]::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 2px;
  background: var(--accent);
}

.nav-toggle {
  display: none;
  background: none;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  padding: 0.35rem 0.9rem;
  font-size: 0.9375rem;
  cursor: pointer;
}

.progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: var(--accent);
  transform-origin: left center;
  transform: scaleX(0);
}

/* Sekcje */
.sec {
  padding: clamp(4.5rem, 11vw, 9rem) var(--gutter);
  border-top: 1px solid var(--line);
}

.sec-in {
  max-width: var(--max);
  margin: 0 auto;
}

.sec-split {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: 2rem clamp(2rem, 5vw, 4rem);
  align-items: start;
}

.sec-title {
  font-size: clamp(2.25rem, 5vw, 4rem);
  font-weight: 700;
  font-stretch: 78%;
  line-height: 0.95;
  letter-spacing: -0.03em;
}

.sec-split > .sec-title {
  position: sticky;
  top: calc(var(--header-h) + 1.5rem);
}

.sub {
  font-size: 1.375rem;
  font-weight: 650;
  font-stretch: 85%;
  letter-spacing: -0.01em;
}

.prose {
  max-width: 62ch;
  display: grid;
  gap: 1.15rem;
  color: var(--text-2);
}

.prose .lead {
  font-size: clamp(1.25rem, 2.2vw, 1.5rem);
  line-height: 1.45;
  color: var(--text);
  letter-spacing: -0.005em;
}

.facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 2.75rem 0 3.5rem;
  border-top: 1px solid var(--line);
}

.facts > div {
  padding: 1rem 0;
  border-bottom: 1px solid var(--line);
}

.facts dt,
.skills dt,
.contact-list dt {
  font-size: 0.875rem;
  color: var(--muted);
}

.facts dd { font-size: 1.0625rem; }

.skills { margin-top: 1.25rem; border-top: 1px solid var(--line); }

.skill-row {
  display: grid;
  grid-template-columns: 11rem minmax(0, 1fr);
  gap: 1rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--line);
}

.skill-row dt { padding-top: 0.15rem; }

.inline-list {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem 0;
}

.inline-list li:not(:last-child)::after {
  content: ',';
  margin-right: 0.4em;
  color: var(--muted-2);
}

/* Doświadczenie */
.xp { list-style: none; border-top: 1px solid var(--line); }

.xp-item {
  display: grid;
  grid-template-columns: 12rem minmax(0, 1fr);
  gap: 1rem 2rem;
  padding: 2rem 0;
  border-bottom: 1px solid var(--line);
}

.xp-when {
  display: grid;
  gap: 0.35rem;
  align-content: start;
  font-size: 0.9375rem;
  color: var(--text-2);
}

.xp-type { font-size: 0.875rem; color: var(--muted); }

.xp-item--award .xp-type { color: var(--accent); }

.xp-title {
  font-size: clamp(1.35rem, 2.4vw, 1.75rem);
  font-weight: 650;
  font-stretch: 85%;
  line-height: 1.15;
  letter-spacing: -0.015em;
}

.xp-org { margin-top: 0.25rem; color: var(--accent-ink); }

.xp-desc {
  margin-top: 0.85rem;
  max-width: 62ch;
  color: var(--text-2);
}

.xp-tools {
  margin-top: 0.85rem;
  font-size: 0.9375rem;
  color: var(--muted);
}

/* Projekty */
.sec-intro {
  max-width: 54ch;
  color: var(--text-2);
  font-size: 1.125rem;
  padding-top: 0.5rem;
}

.featured {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 clamp(2rem, 5vw, 4rem);
  margin-top: clamp(3rem, 6vw, 5rem);
}

.feat {
  padding: 2.25rem 0 2.75rem;
  border-top: 1px solid var(--line-strong);
}

.feat article { display: grid; gap: 0.9rem; }

.feat-lang,
.rest-meta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: var(--muted);
}

.dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  flex-shrink: 0;
}

.feat-title {
  font-size: clamp(2.25rem, 4.6vw, 3.75rem);
  font-weight: 720;
  font-stretch: 76%;
  line-height: 0.95;
  letter-spacing: -0.03em;
}

.feat-summary {
  font-size: 1.25rem;
  line-height: 1.4;
  max-width: 34ch;
}

.feat-desc {
  color: var(--text-2);
  max-width: 60ch;
}

.feat-tests {
  display: flex;
  gap: 0.6rem;
  align-items: flex-start;
  padding: 0.7rem 0.9rem;
  background: var(--accent-soft);
  border-left: 3px solid var(--accent);
  font-family: var(--mono);
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--text);
}

.feat-tests svg {
  width: 1.1rem;
  height: 1.1rem;
  flex-shrink: 0;
  fill: none;
  stroke: var(--accent);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.feat-tech { font-size: 0.9375rem; color: var(--muted); }

.feat-links { display: flex; flex-wrap: wrap; gap: 1.5rem; margin-top: 0.25rem; }

.feat-links a,
.rest-live,
.contact-list a,
.footer a {
  text-decoration: underline;
  text-decoration-color: var(--line-strong);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.25em;
  transition: text-decoration-color 0.2s, color 0.2s;
}

.feat-links a { font-weight: 600; }

.feat-links a:hover,
.rest-live:hover,
.contact-list a:hover,
.footer a:hover {
  text-decoration-color: var(--accent);
  color: var(--accent);
}

.rest { margin-top: clamp(3.5rem, 7vw, 6rem); }

.rest-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2rem;
  margin-bottom: 1.5rem;
}

.filters { display: flex; flex-wrap: wrap; gap: 0.5rem; }

.chip {
  padding: 0.35rem 0.85rem;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: none;
  font-size: 0.875rem;
  color: var(--text-2);
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s, background 0.2s;
}

.chip:hover { border-color: var(--text-2); color: var(--text); }

.chip[aria-pressed='true'] {
  background: var(--text);
  border-color: var(--text);
  color: var(--bg);
}

.rest-list { list-style: none; border-top: 1px solid var(--line); }

.rest-item {
  position: relative;
  border-bottom: 1px solid var(--line);
}

.rest-link {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 6fr) minmax(0, 2fr);
  gap: 0.5rem 2rem;
  align-items: baseline;
  padding: 1.15rem 0.75rem 1.15rem 0;
  text-decoration: none;
  transition: background 0.2s;
}

.rest-link:hover { background: var(--bg-2); }
.rest-link:hover .rest-title { color: var(--accent); }

.rest-title {
  font-size: 1.25rem;
  font-weight: 650;
  font-stretch: 85%;
  letter-spacing: -0.01em;
  transition: color 0.2s;
}

.rest-summary { color: var(--text-2); }

.rest-live {
  position: absolute;
  right: 0.75rem;
  bottom: 1.15rem;
  font-size: 0.875rem;
  color: var(--text-2);
}

/* Kontakt */
.sec--contact { padding-bottom: clamp(5rem, 12vw, 10rem); }

.contact-lead {
  max-width: 52ch;
  margin-top: 1.5rem;
  font-size: 1.125rem;
  color: var(--text-2);
}

.mail-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
  margin-top: clamp(2.5rem, 6vw, 4rem);
}

.mail {
  font-size: clamp(1.6rem, 6.2vw, 5.5rem);
  font-weight: 700;
  font-stretch: 75%;
  line-height: 1;
  letter-spacing: -0.03em;
  text-decoration: none;
  overflow-wrap: anywhere;
  background: linear-gradient(var(--accent), var(--accent)) left bottom / 0 3px no-repeat;
  padding-bottom: 0.08em;
  transition: background-size 0.35s ease, color 0.2s;
}

.mail:hover { background-size: 100% 3px; color: var(--accent); }

.contact-list {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.5rem 2rem;
  margin-top: clamp(3rem, 6vw, 4.5rem);
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
}

.contact-list dd { margin-top: 0.25rem; overflow-wrap: anywhere; }

/* Stopka */
.footer {
  border-top: 1px solid var(--line);
  padding: 2rem var(--gutter) 2.5rem;
  font-size: 0.875rem;
  color: var(--muted);
}

.footer-in {
  max-width: var(--max);
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
  gap: 1rem 3rem;
}

.consent { font-size: 0.8125rem; line-height: 1.5; }

/* Tablet */
@media (max-width: 900px) {
  .sec-split { grid-template-columns: 1fr; }
  .sec-split > .sec-title { position: static; }
  .featured { grid-template-columns: 1fr; }
  .rest-link { grid-template-columns: minmax(0, 1fr) auto; }
  .rest-summary { grid-column: 1 / -1; grid-row: 2; }
  .rest-meta { grid-row: 1; grid-column: 2; }
  .rest-live { position: static; display: inline-block; margin: -0.5rem 0 1.15rem; }
  .contact-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .footer-in { grid-template-columns: 1fr; }
}

/* Telefon */
@media (max-width: 640px) {
  .nav-toggle { display: inline-block; }

  .nav-list {
    position: fixed;
    inset: var(--header-h) 0 auto;
    flex-direction: column;
    gap: 0;
    padding: 0.5rem var(--gutter) 1.5rem;
    background: rgba(13, 13, 13, 0.97);
    border-bottom: 1px solid var(--line);
    visibility: hidden;
    opacity: 0;
    transform: translateY(-0.5rem);
    transition: opacity 0.2s, transform 0.2s, visibility 0.2s;
  }

  .topbar--open .nav-list {
    visibility: visible;
    opacity: 1;
    transform: none;
  }

  .nav-list a {
    display: block;
    padding: 0.9rem 0;
    font-size: 1.5rem;
    font-weight: 600;
    font-stretch: 80%;
    border-bottom: 1px solid var(--line);
  }

  .nav-list a[aria-current]::after { display: none; }
  .nav-list a[aria-current] { color: var(--accent); }

  .facts { grid-template-columns: 1fr; }
  .skill-row { grid-template-columns: 1fr; gap: 0.25rem; }
  .xp-item { grid-template-columns: 1fr; gap: 0.75rem; }
  .xp-when { grid-auto-flow: column; justify-content: start; gap: 1rem; }
  .contact-list { grid-template-columns: 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  .nav-list, .mail, .topbar { transition: none; }
}
</style>
