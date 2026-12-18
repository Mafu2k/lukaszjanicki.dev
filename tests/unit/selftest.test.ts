// Testy jednostkowe czystych funkcji z lib/selftest.ts: te same reguły oceniają
// stronę w przeglądarce odwiedzającego, więc muszą być pewne.
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  evaluateBudget,
  evaluateCdn,
  evaluateCompression,
  evaluateHeadingOrder,
  evaluateLength,
  evaluateProtocol,
  evaluateSecurityHeaders,
  formatKb,
  formatMs,
  headerMap,
  limits,
  probe,
  type CheckResult,
} from '../../lib/selftest.ts'
import { fill } from '../../lib/format.ts'

const labels = { skippedLocal: 'local', skippedUnsupported: 'unsupported', cached: 'cache', noCookies: 'none' }
const byId = (results: CheckResult[], id: string) => results.find(r => r.id === id)

const strictHeaders = headerMap([
  ['X-Content-Type-Options', 'nosniff'],
  ['X-Frame-Options', 'DENY'],
  ['Referrer-Policy', 'strict-origin-when-cross-origin'],
  ['Permissions-Policy', 'camera=()'],
  ['Content-Security-Policy', "default-src 'self'; frame-ancestors 'none'"],
  ['Strict-Transport-Security', 'max-age=63072000; includeSubDomains'],
])

describe('evaluateSecurityHeaders', () => {
  it('zalicza komplet poprawnych nagłówków', () => {
    const results = evaluateSecurityHeaders(strictHeaders, { secure: true, labels })
    assert.equal(results.length, 6)
    assert.ok(results.every(r => r.status === 'passed'), JSON.stringify(results))
  })

  it('oblewa brakujące nagłówki', () => {
    const results = evaluateSecurityHeaders({}, { secure: true, labels })
    for (const id of ['nosniff', 'frame', 'referrer', 'permissions', 'csp', 'hsts']) {
      assert.equal(byId(results, id)?.status, 'failed', id)
    }
  })

  it('pomija HSTS bez HTTPS zamiast go oblewać', () => {
    const hsts = byId(evaluateSecurityHeaders(strictHeaders, { secure: false, labels }), 'hsts')
    assert.deepEqual(hsts, { id: 'hsts', stage: 'scan', status: 'skipped', detail: 'local' })
  })

  it('uznaje frame-ancestors z CSP bez X-Frame-Options', () => {
    const h = headerMap([['Content-Security-Policy', "frame-ancestors 'none'"]])
    assert.equal(byId(evaluateSecurityHeaders(h, { secure: true, labels }), 'frame')?.status, 'passed')
  })

  it('oblewa Referrer-Policy: unsafe-url i za krótkie HSTS', () => {
    const h = headerMap([
      ['Referrer-Policy', 'unsafe-url'],
      ['Strict-Transport-Security', 'max-age=3600'],
    ])
    const results = evaluateSecurityHeaders(h, { secure: true, labels })
    assert.equal(byId(results, 'referrer')?.status, 'failed')
    assert.equal(byId(results, 'hsts')?.status, 'failed')
  })
})

describe('evaluateBudget', () => {
  it('porównuje wartość z limitem', () => {
    assert.equal(evaluateBudget('lcp', 'deploy', 1200, limits.lcpMs, String, labels).status, 'passed')
    assert.equal(evaluateBudget('lcp', 'deploy', 2600, limits.lcpMs, String, labels).status, 'failed')
  })

  it('pomija pomiar, którego przeglądarka nie dostarcza', () => {
    const r = evaluateBudget('cls', 'deploy', null, limits.cls, String, labels)
    assert.equal(r.status, 'skipped')
    assert.equal(r.detail, 'unsupported')
  })
})

describe('evaluateHeadingOrder', () => {
  it('przepuszcza hierarchię bez przeskoków', () => {
    assert.equal(evaluateHeadingOrder([1, 2, 3, 2, 3, 3, 2]).status, 'passed')
  })

  it('wykrywa przeskok poziomu', () => {
    const r = evaluateHeadingOrder([1, 2, 4])
    assert.equal(r.status, 'failed')
    assert.equal(r.detail, 'h2 → h4')
  })

  it('oblewa stronę bez nagłówków', () => {
    assert.equal(evaluateHeadingOrder([]).status, 'failed')
  })
})

describe('evaluateLength', () => {
  it('liczy znaki, a nie bajty (polskie litery)', () => {
    assert.equal(evaluateLength('title', 'Łukasz Janicki – Junior DevOps, Cloud i QA', 30, 65).detail, '42')
  })

  it('oblewa zbyt krótki tekst', () => {
    assert.equal(evaluateLength('title', 'Portfolio', 30, 65).status, 'failed')
  })
})

describe('dostarczanie', () => {
  it('rozpoznaje kompresję i pomija jej brak lokalnie', () => {
    assert.equal(evaluateCompression('br', false, labels).status, 'passed')
    assert.equal(evaluateCompression(undefined, false, labels).status, 'failed')
    assert.equal(evaluateCompression(undefined, true, labels).status, 'skipped')
  })

  it('wymaga HTTP/2 lub HTTP/3 poza localhostem', () => {
    assert.equal(evaluateProtocol('h2', false, labels).status, 'passed')
    assert.equal(evaluateProtocol('h3', false, labels).status, 'passed')
    assert.equal(evaluateProtocol('http/1.1', false, labels).status, 'failed')
    assert.equal(evaluateProtocol('http/1.1', true, labels).status, 'skipped')
  })

  it('odczytuje region i cache z nagłówków Vercela', () => {
    const r = evaluateCdn({ 'x-vercel-id': 'fra1::iad1::abc-123', 'x-vercel-cache': 'HIT' }, false, labels)
    assert.equal(r.status, 'passed')
    assert.equal(r.detail, 'Vercel, fra1, cache HIT')
  })
})

describe('formatowanie', () => {
  it('formatuje czas i rozmiar', () => {
    assert.equal(formatMs(0.4, 'pl'), '<1 ms')
    assert.equal(formatMs(212.6, 'pl'), '213 ms')
    assert.equal(formatMs(1500, 'pl'), '1,5 s')
    assert.equal(formatMs(1500, 'en'), '1.5 s')
    assert.equal(formatKb(150 * 1024), '150 kB')
    assert.equal(formatKb(10), '1 kB')
  })

  it('wstawia wartości w szablon i zostawia nieznane pola', () => {
    assert.equal(fill('{passed} z {total} w {ms}', { passed: 3, total: 4, ms: '1 s' }), '3 z 4 w 1 s')
    assert.equal(fill('{a} {b}', { a: 1 }), '1 {b}')
  })
})

describe('probe', () => {
  it('pobiera stronę z sieci, bo kopia z pamięci podręcznej Chromium traci nagłówek HSTS', async () => {
    const original = globalThis.fetch
    let init: RequestInit | undefined
    globalThis.fetch = (async (_url: string | URL | Request, options?: RequestInit) => {
      init = options
      return new Response('<p>x</p>', {
        headers: { 'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload' },
      })
    }) as typeof fetch
    try {
      const p = await probe('/')
      assert.equal(init?.cache, 'no-store')
      assert.equal(p?.headers['strict-transport-security'], 'max-age=63072000; includeSubDomains; preload')
    } finally {
      globalThis.fetch = original
    }
  })
})
