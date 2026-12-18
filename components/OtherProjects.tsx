'use client'

import { useState, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'
import LangDot from './LangDot'

export interface ListedProject {
  slug: string
  title: string
  lang: string
  summary: string
  link: string
  live?: string
  team?: boolean
}

interface Props {
  projects: ListedProject[]
  labels: { title: string; filterLabel: string; all: string; live: string; team: string; code: string }
}

type ViewTransitionDoc = Document & { startViewTransition?: (update: () => void) => unknown }

export default function OtherProjects({ projects, labels }: Props) {
  const [filter, setFilter] = useState<string | null>(null)
  const langs = [...new Set(projects.map(p => p.lang))]
  const visible = filter ? projects.filter(p => p.lang === filter) : projects

  // Filtrowanie przez View Transitions: elementy przesuwają się na nowe miejsca
  // zamiast przeskakiwać. Bez wsparcia przeglądarki albo przy ograniczonym ruchu
  // lista po prostu się podmienia.
  const choose = (next: string | null) => {
    const doc = document as ViewTransitionDoc
    if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFilter(next)
      return
    }
    doc.startViewTransition(() => flushSync(() => setFilter(next)))
  }

  return (
    <div className="rest">
      <div className="rest-head">
        <h3 className="sub">{labels.title}</h3>
        <div className="filters" role="group" aria-label={labels.filterLabel}>
          <button type="button" className="chip" aria-pressed={filter === null} onClick={() => choose(null)}>
            {labels.all}
            <span className="chip-count">{projects.length}</span>
          </button>
          {langs.map(l => (
            <button key={l} type="button" className="chip" aria-pressed={filter === l} onClick={() => choose(l)}>
              {l}
              <span className="chip-count">{projects.filter(p => p.lang === l).length}</span>
            </button>
          ))}
        </div>
      </div>

      <ul className="rest-list">
        {visible.map(p => (
          <li key={p.slug} className="rest-item" style={{ viewTransitionName: `p-${p.slug}` } as CSSProperties}>
            <a href={p.link} target="_blank" rel="noopener" className="rest-link">
              <span className="rest-title">{p.title}</span>
              <span className="rest-summary">{p.summary}</span>
              <span className="rest-meta">
                <LangDot lang={p.lang} />
                {p.lang}
                {p.team ? `, ${labels.team}` : null}
              </span>
              <span className="sr-only">, {labels.code}</span>
            </a>
            {p.live ? (
              <a href={p.live} target="_blank" rel="noopener" className="rest-live">
                {labels.live}
                <span className="sr-only"> {p.title}</span>
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  )
}
