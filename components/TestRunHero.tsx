'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

type CheckState = 'pending' | 'running' | 'passed'

interface Props {
  checks: { id: string; text: string }[]
  email: string
  github: string
}

const fmtMs = (ms: number) => `${Math.max(1, Math.round(ms))} ms`
const fmtS = (ms: number) => `${(ms / 1000).toFixed(2).replace('.', ',')} s`

export default function TestRunHero({ checks, email, github }: Props) {
  // Stan startowy to "wszystko zaliczone": tak strona wygląda w HTML-u
  // wygenerowanym przy buildzie, dla robotów i bez JavaScriptu.
  const [states, setStates] = useState<CheckState[]>(() => checks.map(() => 'passed'))
  const [times, setTimes] = useState<string[]>(() => checks.map(() => ''))
  const [total, setTotal] = useState('')
  const [running, setRunning] = useState(false)
  const timers = useRef<number[]>([])

  const passed = states.filter(s => s === 'passed').length

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  const wait = (ms: number) =>
    new Promise<void>(resolve => {
      timers.current.push(window.setTimeout(resolve, ms))
    })

  // Czasy nie są zmyślone: to rzeczywisty czas, jaki dana linia "się wykonywała".
  const run = useCallback(async () => {
    clearTimers()
    setRunning(true)
    setStates(checks.map(() => 'pending'))
    setTimes(checks.map(() => ''))
    setTotal('')
    document.documentElement.classList.remove('run-pending')

    const t0 = performance.now()
    for (let i = 0; i < checks.length; i++) {
      const start = performance.now()
      setStates(prev => prev.map((s, j) => (j === i ? 'running' : s)))
      await wait(i === 0 ? 420 : 260 + Math.random() * 240)
      const elapsed = fmtMs(performance.now() - start)
      setStates(prev => prev.map((s, j) => (j === i ? 'passed' : s)))
      setTimes(prev => prev.map((t, j) => (j === i ? elapsed : t)))
    }
    setTotal(fmtS(performance.now() - t0))
    setRunning(false)
  }, [checks])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.remove('run-pending')
      return
    }
    // Uruchomienie animacji po hydratacji to celowa synchronizacja z przeglądarką.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    run()
    return clearTimers
  }, [run])

  return (
    <header className={`hero${running ? ' is-running' : ''}`} id="top">
      <div className="hero-in">
        <div className="suite">
          <span className="suite-name">LukaszJanickiTest</span>
          <button type="button" className="rerun" disabled={running} onClick={run}>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
            </svg>
            {running ? 'Testy w toku' : 'Uruchom ponownie'}
          </button>
        </div>

        <ol className="run" aria-label="Wyniki testów">
          {checks.map((check, i) => (
            <li key={check.id} className={`check is-${states[i]}${i === 0 ? ' check--name' : ''}`}>
              <span className="mark" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              {i === 0 ? <h1 className="line">{check.text}</h1> : <p className="line">{check.text}</p>}
              <span className="time">{times[i]}</span>
              <span className="sr-only">{states[i] === 'passed' ? ', zaliczony' : ', w toku'}</span>
            </li>
          ))}
        </ol>

        <div
          className="bar"
          role="progressbar"
          aria-label="Postęp testów"
          aria-valuenow={passed}
          aria-valuemin={0}
          aria-valuemax={checks.length}
        >
          <span className="bar-fill" style={{ transform: `scaleX(${passed / checks.length})` }} />
        </div>
        <p className="summary" aria-live="polite">
          {passed === checks.length
            ? `${checks.length} z ${checks.length} testów zaliczonych${total ? ` w ${total}` : ''}`
            : `Uruchamiam ${passed + 1} z ${checks.length}`}
        </p>

        <div className="cta">
          <a href={`mailto:${email}`} className="btn btn--primary">
            Napisz do mnie
          </a>
          <a href="#projekty" className="btn">
            Zobacz projekty
          </a>
          <a href={github} className="btn btn--quiet" target="_blank" rel="noopener">
            GitHub
          </a>
        </div>
      </div>
    </header>
  )
}
