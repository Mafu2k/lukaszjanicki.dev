import type { Content, TimelineEntry } from '@/data/content'

// Doświadczenie od najnowszego. Wpisy zaplanowane są nad kreską „dziś”,
// przeszłe pod nią. Pionowa linia po lewej wypełnia się przy przewijaniu.
export default function Experience({ c, id }: { c: Content['experience']; id: string }) {
  const nowIndex = c.entries.findIndex(e => !e.planned)
  const rows: ({ type: 'entry'; entry: TimelineEntry } | { type: 'now' })[] = []
  c.entries.forEach((entry, i) => {
    if (i === nowIndex) rows.push({ type: 'now' })
    rows.push({ type: 'entry', entry })
  })

  return (
    <section id={id} className="sec" aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <header className="sec-head">
          <h2 id={`${id}-h`} className="sec-title">
            {c.title}
          </h2>
          <p className="sec-intro">{c.intro}</p>
        </header>
        <ol className="xp">
          {rows.map(r =>
            r.type === 'now' ? (
              <li key="now" className="xp-now">
                <span className="xp-now-word">{c.now}</span>
                <span className="xp-now-date">{c.nowDate}</span>
              </li>
            ) : (
              <li key={r.entry.title} className="xp-item" data-kind={r.entry.kind} data-planned={r.entry.planned || undefined}>
                <p className="xp-when">
                  {r.entry.datetime ? <time dateTime={r.entry.datetime}>{r.entry.when}</time> : <span>{r.entry.when}</span>}
                  <span className="xp-kind">{c.kinds[r.entry.kind]}</span>
                </p>
                <div className="xp-what">
                  <h3 className="xp-title">{r.entry.title}</h3>
                  {r.entry.org ? <p className="xp-org">{r.entry.org}</p> : null}
                </div>
                {r.entry.desc || r.entry.tools ? (
                  <div className="xp-more">
                    {r.entry.desc ? <p className="xp-desc">{r.entry.desc}</p> : null}
                    {r.entry.tools ? (
                      <ul className="tags" aria-label={c.toolsLabel}>
                        {r.entry.tools.map(t => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ) : null}
              </li>
            ),
          )}
        </ol>
      </div>
    </section>
  )
}
