'use client'

import type { CSSProperties } from 'react'
import { stageIds } from '@/data/site'
import StatusIcon from '../StatusIcon'
import { asserted, useSelfTest } from './SelfTestProvider'

// Pasek w hero: cztery etapy z bieżącego biegu i link do pełnego logu niżej.
export default function HeroStrip({ logHref }: { logHref: string }) {
  const { t, stages } = useSelfTest()
  const done = stageIds.filter(id => stages[id].status === 'passed' || stages[id].status === 'failed').length

  return (
    <div className="strip" style={{ '--done': done } as CSSProperties}>
      <p className="strip-label">{t.strip}</p>
      <ol className="strip-stages">
        {stageIds.map(id => {
          const st = stages[id]
          const a = asserted(st.results)
          const passed = a.filter(r => r.status === 'passed').length
          return (
            <li key={id} className="strip-stage" data-status={st.status}>
              <StatusIcon status={st.status} small />
              <span className="strip-name">{t.stageNames[id]}</span>
              <span className="sr-only">, {t.status[st.status]}</span>
              <span className="strip-count">{st.ms === null ? '' : `${passed}/${a.length}`}</span>
            </li>
          )
        })}
      </ol>
      <a className="strip-link" href={logHref}>
        {t.stripLink}
      </a>
    </div>
  )
}
