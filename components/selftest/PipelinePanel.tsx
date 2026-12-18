'use client'

import { useEffect, useRef, type KeyboardEvent } from 'react'
import { stageIds, type StageId } from '@/data/site'
import { formatMs } from '@/lib/selftest'
import { fill } from '@/lib/format'
import StatusIcon, { type Status } from '../StatusIcon'
import { asserted, useSelfTest } from './SelfTestProvider'

// Pełny log testów: zakładki etapów i lista asercji wybranego etapu.
export default function PipelinePanel() {
  const { t, locale, stages, running, total, selected, select, run } = useSelfTest()
  const logRef = useRef<HTMLOListElement>(null)
  const tabRefs = useRef<Partial<Record<StageId, HTMLButtonElement | null>>>({})

  // Podczas biegu log przewija się do ostatniej linii.
  useEffect(() => {
    const el = logRef.current
    if (el && running) el.scrollTop = el.scrollHeight
  }, [stages, running])

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = stageIds.indexOf(selected)
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? stageIds[(i + 1) % stageIds.length]
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? stageIds[(i - 1 + stageIds.length) % stageIds.length]
          : e.key === 'Home'
            ? stageIds[0]
            : e.key === 'End'
              ? stageIds[stageIds.length - 1]
              : null
    if (!next) return
    e.preventDefault()
    select(next)
    tabRefs.current[next]?.focus()
  }

  const all = stageIds.flatMap(id => stages[id].results)
  const checked = asserted(all)
  const failed = checked.filter(r => r.status === 'failed').length
  const current = stages[selected]
  const lines = current.results.slice(0, current.shown)

  return (
    <div className="run" data-running={running || undefined}>
      <div className="run-bar">
        <p className="run-summary" aria-live="polite" data-failed={failed > 0 || undefined}>
          {total === null
            ? t.liveWaiting
            : failed
              ? fill(t.summaryFailed, { failed, total: checked.length })
              : fill(t.summary, { passed: checked.length, total: checked.length, ms: formatMs(total, locale) })}
        </p>
        <button type="button" className="run-again" onClick={() => void run()} disabled={running}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v5h-5" />
          </svg>
          {t.rerun}
        </button>
      </div>

      <div className="stages" role="tablist" aria-label={t.stagesLabel} onKeyDown={onKey}>
        {stageIds.map(id => {
          const st = stages[id]
          const a = asserted(st.results)
          const passed = a.filter(r => r.status === 'passed').length
          return (
            <button
              key={id}
              ref={el => {
                tabRefs.current[id] = el
              }}
              type="button"
              role="tab"
              id={`stage-${id}`}
              aria-selected={selected === id}
              aria-controls="run-log"
              tabIndex={selected === id ? 0 : -1}
              className="stage"
              data-status={st.status}
              onClick={() => select(id)}
            >
              <StatusIcon status={st.status} />
              <span className="stage-name">{t.stageNames[id]}</span>
              <span className="sr-only">, {t.status[st.status]}</span>
              <span className="stage-count">{st.status === 'queued' ? '' : `${passed}/${a.length}`}</span>
              <span className="stage-ms">{st.ms === null ? '' : formatMs(st.ms, locale)}</span>
            </button>
          )
        })}
      </div>

      <div className="log" role="tabpanel" id="run-log" aria-labelledby={`stage-${selected}`}>
        <ol ref={logRef} className="log-lines" tabIndex={0} aria-label={t.logLabel}>
          {lines.map(r => (
            <li key={`${r.stage}-${r.id}`} className="log-line" data-status={r.status}>
              <StatusIcon status={r.status as Status} small />
              <span className="sr-only">{t.status[r.status]}: </span>
              <span className="log-text">{t.checks[r.id] ?? r.id}</span>
              {r.detail ? <span className="log-detail">{r.detail}</span> : null}
            </li>
          ))}
          {current.status === 'running' ? <li className="log-caret" aria-hidden="true" /> : null}
        </ol>
        {all.length === 0 ? (
          <p className="log-empty">
            {t.queued}
            <noscript> {t.noscript}</noscript>
          </p>
        ) : null}
      </div>
    </div>
  )
}
