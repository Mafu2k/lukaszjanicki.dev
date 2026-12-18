// Testy, które strona uruchamia sama na sobie w przeglądarce odwiedzającego.
// Funkcje oceniające są czyste (dostają dane, zwracają wynik), więc da się je
// testować jednostkowo bez przeglądarki. Zbieranie danych z DOM-u i Performance
// API jest osobno, w collect*.

import type { StageId } from '../data/site.ts'

export type CheckStatus = 'passed' | 'failed' | 'skipped' | 'info'

export interface CheckResult {
  id: string
  stage: StageId
  status: CheckStatus
  detail?: string
}

export interface DetailLabels {
  skippedLocal: string
  skippedUnsupported: string
  cached: string
  noCookies: string
}

export const limits = {
  jsBytes: 200 * 1024,
  pageBytes: 500 * 1024,
  ttfbMs: 800,
  lcpMs: 2500,
  cls: 0.1,
  titleMin: 30,
  titleMax: 65,
  descriptionMin: 70,
  descriptionMax: 170,
  /** HSTS krótsze niż pół roku uznaję za za słabe. */
  hstsMinSeconds: 15552000,
} as const

const result = (id: string, stage: StageId, ok: boolean, detail?: string): CheckResult => ({
  id,
  stage,
  status: ok ? 'passed' : 'failed',
  detail,
})

export function formatKb(bytes: number): string {
  return `${Math.max(1, Math.round(bytes / 1024))} kB`
}

export function formatMs(ms: number, locale: string): string {
  if (ms < 1) return '<1 ms'
  if (ms < 1000) return `${Math.round(ms)} ms`
  return `${(ms / 1000).toLocaleString(locale, { maximumFractionDigits: 2 })} s`
}

/** Normalizuje nagłówki do mapy z kluczami małymi literami. */
export function headerMap(entries: Iterable<[string, string]>): Record<string, string> {
  const map: Record<string, string> = {}
  for (const [k, v] of entries) map[k.toLowerCase()] = v
  return map
}

interface HeaderContext {
  secure: boolean
  labels: DetailLabels
}

export function evaluateSecurityHeaders(h: Record<string, string>, ctx: HeaderContext): CheckResult[] {
  const get = (k: string) => (h[k] ?? '').trim()
  const csp = get('content-security-policy')
  const xfo = get('x-frame-options')
  const out: CheckResult[] = []

  out.push(result('nosniff', 'scan', get('x-content-type-options').toLowerCase() === 'nosniff'))

  const frameByXfo = /^(deny|sameorigin)$/i.test(xfo)
  const frameByCsp = /frame-ancestors\s+('none'|'self')/i.test(csp)
  out.push(
    result(
      'frame',
      'scan',
      frameByXfo || frameByCsp,
      [frameByCsp ? 'frame-ancestors' : '', frameByXfo ? `X-Frame-Options: ${xfo.toUpperCase()}` : '']
        .filter(Boolean)
        .join(', ') || undefined,
    ),
  )

  const referrer = get('referrer-policy')
  out.push(result('referrer', 'scan', referrer !== '' && !/unsafe-url/i.test(referrer), referrer || undefined))

  out.push(result('permissions', 'scan', get('permissions-policy') !== ''))

  const directives = csp.split(';').map(d => d.trim()).filter(Boolean)
  out.push(result('csp', 'scan', directives.length > 0, directives.length ? String(directives.length) : undefined))

  if (!ctx.secure) {
    out.push({ id: 'hsts', stage: 'scan', status: 'skipped', detail: ctx.labels.skippedLocal })
  } else {
    const maxAge = Number(/max-age=(\d+)/i.exec(get('strict-transport-security'))?.[1] ?? 0)
    out.push(result('hsts', 'scan', maxAge >= limits.hstsMinSeconds, maxAge ? `max-age=${maxAge}` : undefined))
  }
  return out
}

/** Liczba albo brak pomiaru: brak oznacza, że przeglądarka tego nie mierzy. */
export function evaluateBudget(
  id: string,
  stage: StageId,
  value: number | null,
  max: number,
  format: (v: number) => string,
  labels: DetailLabels,
): CheckResult {
  if (value === null || Number.isNaN(value)) return { id, stage, status: 'skipped', detail: labels.skippedUnsupported }
  return result(id, stage, value < max, format(value))
}

export function evaluateLength(id: string, text: string, min: number, max: number): CheckResult {
  const len = [...text.trim()].length
  return result(id, 'test', len >= min && len <= max, String(len))
}

export function evaluateCompression(encoding: string | undefined, local: boolean, labels: DetailLabels): CheckResult {
  const enc = (encoding ?? '').toLowerCase()
  if (!enc && local) return { id: 'compression', stage: 'deploy', status: 'skipped', detail: labels.skippedLocal }
  return result('compression', 'deploy', /\b(br|gzip|zstd|deflate)\b/.test(enc), enc || undefined)
}

export function evaluateProtocol(protocol: string | undefined, local: boolean, labels: DetailLabels): CheckResult {
  if (local) return { id: 'protocol', stage: 'deploy', status: 'skipped', detail: labels.skippedLocal }
  if (!protocol) return { id: 'protocol', stage: 'deploy', status: 'skipped', detail: labels.skippedUnsupported }
  return result('protocol', 'deploy', /^(h2|h3|http\/[23])/i.test(protocol), protocol)
}

/** Odczytuje region i stan cache z nagłówków Vercela, np. x-vercel-id: fra1::iad1::abc. */
export function evaluateCdn(h: Record<string, string>, local: boolean, labels: DetailLabels): CheckResult {
  const id = h['x-vercel-id']
  if (!id) return { id: 'cdn', stage: 'deploy', status: 'skipped', detail: local ? labels.skippedLocal : labels.skippedUnsupported }
  const region = id.split('::')[0]
  const cache = h['x-vercel-cache']
  return { id: 'cdn', stage: 'deploy', status: 'passed', detail: ['Vercel', region, cache ? `cache ${cache}` : ''].filter(Boolean).join(', ') }
}

/** Sprawdza, czy hierarchia nagłówków nie przeskakuje poziomów (np. h2 → h4). */
export function evaluateHeadingOrder(levels: number[]): CheckResult {
  let prev = 0
  for (const level of levels) {
    if (prev && level > prev + 1) return result('headings', 'test', false, `h${prev} → h${level}`)
    prev = level
  }
  return result('headings', 'test', levels.length > 0, `${levels.length}`)
}

// ---------------------------------------------------------------------------
// Zbieranie danych w przeglądarce

export interface Probe {
  headers: Record<string, string>
  html: string
  ms: number
}

export async function probe(url: string): Promise<Probe | null> {
  const t0 = performance.now()
  try {
    // no-store, a nie no-cache: przy no-cache serwer odpowiada 304, a Chromium składa
    // odpowiedź z kopii w pamięci podręcznej, w której nie zapisuje nagłówka HSTS.
    const res = await fetch(url, { cache: 'no-store', credentials: 'same-origin' })
    const html = await res.text()
    return { headers: headerMap(res.headers.entries()), html, ms: performance.now() - t0 }
  } catch {
    return null
  }
}

function resources(): PerformanceResourceTiming[] {
  return performance.getEntriesByType('resource') as PerformanceResourceTiming[]
}

const size = (e: PerformanceResourceTiming) => e.transferSize || e.encodedBodySize || 0

export function collectBuild(doc: Document, p: Probe | null, labels: DetailLabels): CheckResult[] {
  const h1 = doc.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim() ?? ''
  const html = p?.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ') ?? ''
  const htmlOk = Boolean(p && h1 && html.includes(h1))
  const htmlBytes = p ? new TextEncoder().encode(p.html).length : 0

  const all = resources()
  const scripts = all.filter(e => e.initiatorType === 'script' || /\.js(\?|$)/.test(e.name))
  const jsBytes = scripts.reduce((sum, e) => sum + size(e), 0)
  const fromCache = scripts.length > 0 && scripts.every(e => e.transferSize === 0)
  const fonts = all.filter(e => /\.(woff2?|ttf|otf)(\?|$)/.test(e.name))
  const foreignFonts = fonts.filter(e => new URL(e.name).origin !== location.origin)

  return [
    result('html', 'build', htmlOk, p ? `${formatKb(htmlBytes)} HTML` : undefined),
    result('js', 'build', jsBytes < limits.jsBytes, `${formatKb(jsBytes)}${fromCache ? `, ${labels.cached}` : ''}`),
    result('fonts', 'build', foreignFonts.length === 0, `${fonts.length}`),
  ]
}

function accessibleName(el: Element): string {
  const label = el.getAttribute('aria-label') ?? ''
  const labelledby = el.getAttribute('aria-labelledby')
  const byId = labelledby
    ? labelledby
        .split(/\s+/)
        .map(id => el.ownerDocument.getElementById(id)?.textContent ?? '')
        .join(' ')
    : ''
  return `${label} ${byId} ${el.textContent ?? ''} ${el.getAttribute('title') ?? ''}`.trim()
}

export function collectTest(doc: Document, lang: string): CheckResult[] {
  const out: CheckResult[] = []
  const h1s = doc.querySelectorAll('h1').length
  out.push(result('h1', 'test', h1s === 1, String(h1s)))

  const levels = [...doc.querySelectorAll('h1, h2, h3, h4, h5, h6')]
    .filter(h => !h.closest('[hidden], [aria-hidden="true"]'))
    .map(h => Number(h.tagName[1]))
  out.push(evaluateHeadingOrder(levels))

  const htmlLang = doc.documentElement.lang
  out.push(result('lang', 'test', htmlLang === lang, htmlLang || undefined))

  out.push(evaluateLength('title', doc.title, limits.titleMin, limits.titleMax))
  const description = doc.querySelector('meta[name="description"]')?.getAttribute('content') ?? ''
  out.push(evaluateLength('description', description, limits.descriptionMin, limits.descriptionMax))

  const canonical = doc.querySelector('link[rel="canonical"]')
  const alternates = doc.querySelectorAll('link[rel="alternate"][hreflang]').length
  out.push(result('canonical', 'test', Boolean(canonical) && alternates >= 2, `hreflang: ${alternates}`))

  let types: string[] = []
  let jsonOk = true
  for (const s of doc.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const data = JSON.parse(s.textContent ?? '')
      const graph = Array.isArray(data['@graph']) ? data['@graph'] : [data]
      types = types.concat(graph.map((n: { '@type'?: string }) => n['@type'] ?? '?'))
      if (data.mainEntity?.['@type']) types.push(data.mainEntity['@type'])
    } catch {
      jsonOk = false
    }
  }
  out.push(result('jsonld', 'test', jsonOk && types.includes('Person'), types.join(', ') || undefined))

  const unnamed = [...doc.querySelectorAll('a[href], button')].filter(el => accessibleName(el) === '')
  out.push(result('names', 'test', unnamed.length === 0, String(doc.querySelectorAll('a[href], button').length)))

  const graphics = [...doc.querySelectorAll('img, svg')]
  const undescribed = graphics.filter(el => {
    if (el.closest('[aria-hidden="true"]')) return false
    if (el.tagName === 'IMG') return !el.hasAttribute('alt')
    return !el.getAttribute('aria-label') && !el.querySelector('title') && el.getAttribute('role') !== 'img'
  })
  out.push(result('alt', 'test', undescribed.length === 0, String(graphics.length)))

  const ids = [...doc.querySelectorAll('[id]')].map(el => el.id)
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i)
  out.push(result('ids', 'test', dupes.length === 0, dupes.length ? dupes.slice(0, 3).join(', ') : String(ids.length)))

  const viewport = doc.querySelector('meta[name="viewport"]')?.getAttribute('content') ?? ''
  const blocked = /user-scalable\s*=\s*(no|0)/i.test(viewport) || /maximum-scale\s*=\s*1(\.0)?\b/i.test(viewport)
  out.push(result('zoom', 'test', !blocked))
  return out
}

export function collectScan(doc: Document, p: Probe | null, labels: DetailLabels): CheckResult[] {
  const secure = location.protocol === 'https:'
  const out = p
    ? evaluateSecurityHeaders(p.headers, { secure, labels })
    : (['nosniff', 'frame', 'referrer', 'permissions', 'csp', 'hsts'] as const).map(
        (id): CheckResult => ({ id, stage: 'scan', status: 'skipped', detail: labels.skippedUnsupported }),
      )

  const blank = [...doc.querySelectorAll('a[target="_blank"]')]
  const unsafe = blank.filter(a => !/\bno(opener|referrer)\b/.test(a.getAttribute('rel') ?? ''))
  out.push(result('noopener', 'scan', unsafe.length === 0, String(blank.length)))

  const insecure = resources().filter(e => e.name.startsWith('http:') && new URL(e.name).hostname !== location.hostname)
  out.push(result('mixed', 'scan', insecure.length === 0))

  const inline = [...doc.querySelectorAll('*')].filter(el => [...el.attributes].some(a => /^on[a-z]+$/i.test(a.name)))
  out.push(result('inline', 'scan', inline.length === 0))

  out.push(result('cookies', 'scan', doc.cookie === '', doc.cookie === '' ? labels.noCookies : undefined))
  return out
}

export interface Vitals {
  lcp: number | null
  cls: number | null
}

/** Zaczyna obserwować LCP i CLS. Wpisy buforowane obejmują też te sprzed hydratacji. */
export function observeVitals(): { read: () => Vitals; stop: () => void } {
  const v: Vitals = { lcp: null, cls: null }
  const observers: PerformanceObserver[] = []
  const supported = typeof PerformanceObserver !== 'undefined' ? PerformanceObserver.supportedEntryTypes ?? [] : []

  if (supported.includes('largest-contentful-paint')) {
    const o = new PerformanceObserver(list => {
      const last = list.getEntries().at(-1)
      if (last) v.lcp = last.startTime
    })
    o.observe({ type: 'largest-contentful-paint', buffered: true })
    observers.push(o)
  }
  if (supported.includes('layout-shift')) {
    v.cls = 0
    const o = new PerformanceObserver(list => {
      for (const e of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
        if (!e.hadRecentInput) v.cls = (v.cls ?? 0) + e.value
      }
    })
    o.observe({ type: 'layout-shift', buffered: true })
    observers.push(o)
  }
  return { read: () => ({ ...v }), stop: () => observers.forEach(o => o.disconnect()) }
}

export function collectDeploy(p: Probe | null, vitals: Vitals, locale: string, labels: DetailLabels): CheckResult[] {
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
  const ttfb = nav ? nav.responseStart - nav.startTime : null
  const weight = (nav ? size(nav) : 0) + resources().reduce((sum, e) => sum + size(e), 0)
  const ms = (v: number) => formatMs(v, locale)

  return [
    evaluateBudget('ttfb', 'deploy', ttfb !== null && ttfb > 0 ? ttfb : null, limits.ttfbMs, ms, labels),
    evaluateBudget('lcp', 'deploy', vitals.lcp, limits.lcpMs, ms, labels),
    evaluateBudget('cls', 'deploy', vitals.cls, limits.cls, v => v.toLocaleString(locale, { maximumFractionDigits: 3 }), labels),
    evaluateBudget('weight', 'deploy', weight, limits.pageBytes, formatKb, labels),
    evaluateProtocol(nav?.nextHopProtocol, local, labels),
    evaluateCompression(p?.headers['content-encoding'], local, labels),
    evaluateCdn(p?.headers ?? {}, local, labels),
  ]
}
