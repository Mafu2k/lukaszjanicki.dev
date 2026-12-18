'use client'

import { useState } from 'react'
import type { StageId } from '@/data/site'

export interface TracedArea {
  stage: StageId
  title: string
  text: string
  tools: { name: string; where: string[] }[]
}

interface Props {
  areas: TracedArea[]
  idle: string
  none: string
}

// Każde narzędzie wie, w których projektach i pracach go używałem. Po najechaniu,
// fokusie albo kliknięciu wiersz „trace” pod obszarem pokazuje te miejsca.
export default function SkillTrace({ areas, idle, none }: Props) {
  const [active, setActive] = useState<Record<string, string | null>>({})
  const [pinned, setPinned] = useState<Record<string, string | null>>({})

  return (
    <ol className="areas">
      {areas.map(area => {
        const current = active[area.stage] ?? pinned[area.stage] ?? null
        const tool = area.tools.find(t => t.name === current)
        return (
          <li key={area.stage} className="area" data-stage={area.stage}>
            <p className="area-stage">{area.stage}</p>
            <h3 className="area-title">{area.title}</h3>
            <p className="area-text">{area.text}</p>
            <ul className="tools">
              {area.tools.map(t => (
                <li key={t.name}>
                  <button
                    type="button"
                    className="tool"
                    aria-pressed={pinned[area.stage] === t.name}
                    data-traced={t.where.length > 0 || undefined}
                    onMouseEnter={() => setActive(a => ({ ...a, [area.stage]: t.name }))}
                    onMouseLeave={() => setActive(a => ({ ...a, [area.stage]: null }))}
                    onFocus={() => setActive(a => ({ ...a, [area.stage]: t.name }))}
                    onBlur={() => setActive(a => ({ ...a, [area.stage]: null }))}
                    onClick={() => setPinned(p => ({ ...p, [area.stage]: p[area.stage] === t.name ? null : t.name }))}
                  >
                    {t.name}
                    {t.where.length ? <span className="tool-count">{t.where.length}</span> : null}
                  </button>
                </li>
              ))}
            </ul>
            <p className="trace" aria-live="polite">
              <span className="trace-cmd">trace</span>
              {tool ? (
                <>
                  <span className="trace-arg">{tool.name}</span>
                  <span className="trace-out" key={tool.name}>
                    {tool.where.length ? tool.where.join(', ') : none}
                  </span>
                </>
              ) : (
                <span className="trace-idle">{idle}</span>
              )}
            </p>
          </li>
        )
      })}
    </ol>
  )
}
