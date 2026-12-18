import Image from 'next/image'
import type { CSSProperties, ReactNode } from 'react'
import { media, type CodeFile } from '@/data/media'
import type { Locale } from '@/data/site'
import LiveResult from './selftest/LiveResult'

// Kolorowanie składni bez biblioteki: kilka wyrażeń na język wystarcza dla
// krótkich fragmentów, które tu pokazuję. Kolejność grup ma znaczenie.
const patterns: Record<CodeFile['syntax'], RegExp> = {
  http: /(?<k>^(?:GET|POST|PUT|PATCH|DELETE)\b)|(?<st>^HTTP\/1\.1 \d{3})|(?<p>"[^"]*"(?=\s*:))|(?<s>"[^"]*")|(?<n>\b\d+\b)|(?<ok>BUILD SUCCESS|Failures: 0|Errors: 0)/gm,
  kotlin: /(?<a>@\w+)|(?<k>\b(?:fun|val|var|return)\b)|(?<f>`[^`]*`)|(?<s>"[^"]*")|(?<n>\b\d+\b)/g,
  rules: /(?<k>\b(?:match|allow|if|read|update|create|delete)\b)|(?<p>\b(?:request|resource)\b)|(?<o>&&|==)|(?<s>\{[a-zA-Z]+\})/g,
  sql: /(?<s>'[^']*')|(?<a>@\w+)|(?<k>\b(?:CREATE|OR|REPLACE|SYNONYM|FOR|UPDATE|SET|WHERE|AND|BEGIN|EXCEPTION|WHEN|OTHERS|THEN|RAISE|END)\b)|(?<n>\b\d+\b)/g,
  java: /(?<a>@\w+)|(?<k>\b(?:new|return|for|long|void|int)\b)|(?<s>"[^"]*")|(?<f>\bassertThat\b)|(?<n>\b\d+\b)/g,
}

function highlight(code: string, syntax: CodeFile['syntax']): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  for (const m of code.matchAll(patterns[syntax])) {
    const group = Object.entries(m.groups ?? {}).find(([, v]) => v !== undefined)
    if (!group || m.index === undefined) continue
    if (m.index > last) out.push(code.slice(last, m.index))
    const [name, value] = group
    const tone = name === 'st' ? (value.endsWith('200') || value.endsWith('201') ? 'ok' : 'warn') : name
    out.push(
      <span key={m.index} className={`tk-${tone}`}>
        {value}
      </span>,
    )
    last = m.index + value.length
  }
  out.push(code.slice(last))
  return out
}

export default function ProjectMedia({ slug, locale, logHref }: { slug: string; locale: Locale; logHref: string }) {
  const m = media[slug]
  if (!m) return null

  if (m.kind === 'live') return <LiveResult logHref={logHref} />

  if (m.kind === 'browser') {
    return (
      <figure className="media media--browser">
        <div className="browser">
          <p className="browser-bar" aria-hidden="true">
            <span className="browser-dots" />
            <span className="browser-url">{m.url}</span>
          </p>
          <div className="browser-view">
            <Image
              src={m.shot.image}
              alt={m.shot.alt[locale]}
              sizes="(min-width: 1100px) 46vw, 92vw"
              placeholder="blur"
              className="shot"
            />
          </div>
        </div>
        <figcaption>{m.caption[locale]}</figcaption>
      </figure>
    )
  }

  if (m.kind === 'phones') {
    return (
      <figure className="media media--phones">
        <div className="phones">
          {m.shots.map((s, i) => (
            <div key={i} className="phone" style={{ '--i': i } as CSSProperties}>
              <Image src={s.image} alt={s.alt[locale]} sizes="(min-width: 1100px) 15vw, 30vw" placeholder="blur" className="shot" />
            </div>
          ))}
        </div>
        <figcaption>{m.caption[locale]}</figcaption>
      </figure>
    )
  }

  return (
    <figure className="media media--code">
      <div className="term-stack">
        {m.files.map(f => (
          <div key={f.name} className="term">
            <p className="term-head">
              <span>{f.name}</span>
            </p>
            <pre className="term-code" tabIndex={0}>
              <code>{highlight(f.code, f.syntax)}</code>
            </pre>
          </div>
        ))}
      </div>
      <figcaption>{m.caption[locale]}</figcaption>
    </figure>
  )
}
