import type { Metadata } from 'next'
import Link from 'next/link'
import { fontClasses } from '@/components/RootDocument'
import StatusIcon from '@/components/StatusIcon'
import '@/app/globals.css'

export const metadata: Metadata = {
  title: '404 – Łukasz Janicki',
  description: 'Tej strony nie ma. This page does not exist.',
  robots: { index: false, follow: true },
}

// Adres, który nie pasuje do żadnej strony, to test, który nie przeszedł.
export default function GlobalNotFound() {
  return (
    <html lang="pl" className={fontClasses}>
      <body>
        <main className="notfound">
          <p className="notfound-run">
            <StatusIcon status="failed" />
            <span>GET {'<'}ten adres{'>'}</span>
          </p>
          <h1 className="notfound-title">Test nie przeszedł: tej strony nie ma.</h1>
          <pre className="notfound-trace">
            {'expected: 200 OK\nreceived: 404 Not Found\n    at lukaszjanicki.dev'}
          </pre>
          <p className="notfound-links">
            <Link className="btn btn--gold" href="/">
              Strona główna
            </Link>
            <a className="btn btn--line" href="/en" lang="en" hrefLang="en">
              English version
            </a>
          </p>
        </main>
      </body>
    </html>
  )
}
