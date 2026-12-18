import { Archivo, IBM_Plex_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import type { Locale } from '@/data/site'
import { jsonLd } from '@/lib/seo'
import '@/app/globals.css'

// Archivo ma oś szerokości od 62 do 125 i oś grubości od 100 do 900.
// Na tej zmiennej szerokości opiera się cała typografia i większość animacji.
const sans = Archivo({
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  variable: '--font-sans',
  display: 'swap',
})

// Krój stały tylko dla kodu, logów i odpowiedzi API.
const mono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const fontClasses = `${sans.variable} ${mono.variable}`

export default function RootDocument({ locale, lang, children }: { locale: Locale; lang: string; children: ReactNode }) {
  return (
    <html lang={lang} className={fontClasses} suppressHydrationWarning>
      {/* Komponent renderuje dokument dla root layoutów z app/, więc zwykły <head> jest tu właściwy. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(locale)).replace(/</g, '\\u003c') }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
