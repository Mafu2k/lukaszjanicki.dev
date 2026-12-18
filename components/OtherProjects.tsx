'use client'

import { useState } from 'react'
import type { Project } from '@/data/profile'
import LangDot from './LangDot'

const ALL = 'Wszystkie'

export default function OtherProjects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState(ALL)
  const filters = [ALL, ...new Set(projects.map(p => p.lang))]
  const visible = filter === ALL ? projects : projects.filter(p => p.lang === filter)

  return (
    <div className="rest">
      <div className="rest-head">
        <h3 className="sub">Pozostałe projekty</h3>
        <div className="filters" role="group" aria-label="Filtruj po języku">
          {filters.map(f => (
            <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <ul className="rest-list">
        {visible.map(p => (
          <li key={p.slug} className="rest-item">
            <a href={p.link} target="_blank" rel="noopener" className="rest-link">
              <span className="rest-title">{p.title}</span>
              <span className="rest-summary">{p.summary}</span>
              <span className="rest-meta">
                <LangDot lang={p.lang} />
                {p.lang}
                {p.note ? `, ${p.note}` : null}
              </span>
            </a>
            {p.live ? (
              <a href={p.live} target="_blank" rel="noopener" className="rest-live">
                na żywo<span className="sr-only"> {p.title}</span>
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  )
}
