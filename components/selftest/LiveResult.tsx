'use client'

import { stageIds } from '@/data/site'
import StatusIcon from '../StatusIcon'
import { asserted, useSelfTest } from './SelfTestProvider'

// Karta tej strony w projektach. Zamiast zrzutu ekranu pokazuje wynik testów
// z bieżącego wejścia: to jedyny „zrzut”, który nie może być nieaktualny.
export default function LiveResult({ logHref }: { logHref: string }) {
  const { t, stages, total } = useSelfTest()
  const detail = (id: string) => stageIds.flatMap(s => stages[s].results).find(r => r.id === id)?.detail

  return (
    <figure className="media media--live">
      <div className="term">
        <p className="term-head">
          <span>{t.liveTitle}</span>
        </p>
        <ul className="live-rows">
          {stageIds.map(id => {
            const st = stages[id]
            const a = asserted(st.results)
            const passed = a.filter(r => r.status === 'passed').length
            return (
              <li key={id} className="live-row" data-status={st.status}>
                <StatusIcon status={st.status} small />
                <span className="live-name">{t.stageNames[id]}</span>
                <span className="sr-only">, {t.status[st.status]}</span>
                <span className="live-count">{st.ms === null ? '' : `${passed}/${a.length}`}</span>
              </li>
            )
          })}
        </ul>
        <dl className="live-metrics">
          {(['lcp', 'cls', 'weight', 'js'] as const).map(id => (
            <div key={id}>
              <dt>{id === 'weight' ? t.weight : id.toUpperCase()}</dt>
              <dd>{detail(id) ?? '…'}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption>
        {total === null ? t.liveWaiting : t.liveCaption} <a href={logHref}>{t.stripLink}</a>
      </figcaption>
    </figure>
  )
}
