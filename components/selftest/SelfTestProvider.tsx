'use client'

import { createContext, use, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { stageIds, type Locale, type StageId } from '@/data/site'
import type { Content } from '@/data/content'
import { collectBuild, collectDeploy, collectScan, collectTest, observeVitals, probe, type CheckResult } from '@/lib/selftest'

export type StageStatus = 'queued' | 'running' | 'passed' | 'failed'

export interface StageView {
  status: StageStatus
  results: CheckResult[]
  /** Ile linii logu już widać. Linie pojawiają się po kolei, jak w prawdziwym runnerze. */
  shown: number
  ms: number | null
}

export type Stages = Record<StageId, StageView>

const blank = (): StageView => ({ status: 'queued', results: [], shown: 0, ms: null })
const fresh = (): Stages => ({ build: blank(), test: blank(), scan: blank(), deploy: blank() })

/** Wyniki, które coś sprawdzają. Pominięte i informacyjne nie wchodzą do licznika. */
export const asserted = (results: CheckResult[]) => results.filter(r => r.status === 'passed' || r.status === 'failed')

interface SelfTest {
  t: Content['selftest']
  locale: Locale
  stages: Stages
  running: boolean
  total: number | null
  selected: StageId
  select: (id: StageId) => void
  run: () => Promise<void>
}

const Ctx = createContext<SelfTest | null>(null)

export function useSelfTest(): SelfTest {
  const value = use(Ctx)
  if (!value) throw new Error('useSelfTest poza SelfTestProvider')
  return value
}

interface Props {
  t: Content['selftest']
  locale: Locale
  lang: string
  commit: string | null
  children: ReactNode
}

// Testy strony uruchamiane w przeglądarce odwiedzającego. Jeden bieg zasila
// trzy miejsca: pasek w hero, kartę tej strony w projektach i pełny log.
export default function SelfTestProvider({ t, locale, lang, commit, children }: Props) {
  const [stages, setStages] = useState<Stages>(fresh)
  const [selected, setSelected] = useState<StageId>('build')
  const [running, setRunning] = useState(false)
  const [total, setTotal] = useState<number | null>(null)
  const runId = useRef(0)
  const vitals = useRef<ReturnType<typeof observeVitals> | null>(null)

  const patch = (id: StageId, next: Partial<StageView>) => setStages(prev => ({ ...prev, [id]: { ...prev[id], ...next } }))

  const run = useCallback(async () => {
    const token = ++runId.current
    const alive = () => token === runId.current
    const wait = (ms: number) => new Promise(r => setTimeout(r, ms))
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

    setStages(fresh())
    setSelected('build')
    setTotal(null)
    setRunning(true)
    patch('build', { status: 'running' })

    // Czekam na pełne załadowanie, żeby pomiary zasobów i LCP były kompletne.
    if (document.readyState !== 'complete') {
      await new Promise<void>(r => window.addEventListener('load', () => r(), { once: true }))
    }
    await wait(reduce ? 0 : 400)
    if (!alive()) return

    const timings = {} as Record<StageId, number>
    const results = {} as Record<StageId, CheckResult[]>
    let s = performance.now()
    const p = await probe(location.pathname)
    if (!alive()) return
    results.build = collectBuild(document, p, t.details)
    if (commit) results.build.push({ id: 'commit', stage: 'build', status: 'info', detail: commit })
    timings.build = performance.now() - s
    s = performance.now()
    results.test = collectTest(document, lang)
    timings.test = performance.now() - s
    s = performance.now()
    results.scan = collectScan(document, p, t.details)
    timings.scan = performance.now() - s
    s = performance.now()
    results.deploy = collectDeploy(p, vitals.current?.read() ?? { lcp: null, cls: null }, locale, t.details)
    timings.deploy = performance.now() - s

    const finalStatus = (id: StageId): StageStatus => (results[id].some(r => r.status === 'failed') ? 'failed' : 'passed')
    const sum = stageIds.reduce((acc, id) => acc + timings[id], 0)

    if (reduce) {
      const done = fresh()
      for (const id of stageIds) {
        done[id] = { status: finalStatus(id), results: results[id], shown: results[id].length, ms: timings[id] }
      }
      setStages(done)
      setSelected(stageIds.find(id => finalStatus(id) === 'failed') ?? 'build')
      setTotal(sum)
      setRunning(false)
      return
    }

    for (const id of stageIds) {
      if (!alive()) return
      patch(id, { status: 'running', results: results[id] })
      setSelected(id)
      const step = id === 'build' ? 140 : 70
      for (let i = 1; i <= results[id].length; i++) {
        await wait(step)
        if (!alive()) return
        patch(id, { shown: i })
      }
      await wait(160)
      if (!alive()) return
      patch(id, { status: finalStatus(id), ms: timings[id] })
      await wait(220)
    }
    if (!alive()) return
    const firstFailed = stageIds.find(id => finalStatus(id) === 'failed')
    if (firstFailed) setSelected(firstFailed)
    setTotal(sum)
    setRunning(false)
  }, [commit, lang, locale, t.details])

  useEffect(() => {
    vitals.current = observeVitals()
    // Start biegu po hydratacji to synchronizacja z zewnętrznym systemem (DOM, Performance API).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void run()
    return () => {
      runId.current = -1
      vitals.current?.stop()
    }
  }, [run])

  return (
    <Ctx value={{ t, locale, stages, running, total, selected, select: setSelected, run }}>{children}</Ctx>
  )
}
