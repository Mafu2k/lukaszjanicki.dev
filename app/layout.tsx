import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, JetBrains_Mono } from 'next/font/google'
import { site } from '@/data/profile'
import './globals.css'

// next/font pobiera fonty przy buildzie i serwuje je z tej samej domeny,
// z preloadem i dopasowanym fallbackiem, więc tekst nie skacze przy ładowaniu.
const sans = Bricolage_Grotesque({
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth', 'opsz'],
  variable: '--font-sans',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-mono',
  display: 'swap',
})

const title = 'Łukasz Janicki – Tester automatyzujący (QA Automation), Java'
const description =
  'Łukasz Janicki, tester automatyzujący w ING. Testy aplikacji i API w Javie: JUnit, JMeter, CI/CD. Projekty na GitHubie, doświadczenie i kontakt.'
const shareTitle = 'Łukasz Janicki – Tester automatyzujący w ING'
const shareDescription = 'Testy aplikacji i API w Javie: JUnit, JMeter, CI/CD. Portfolio, projekty i kontakt.'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    'tester automatyzujący',
    'QA Automation',
    'tester oprogramowania',
    'Java',
    'JUnit',
    'JMeter',
    'testy API',
    'CI/CD',
    'Spring Boot',
    'Śląsk',
    'Katowice',
  ],
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'profile',
    locale: 'pl_PL',
    url: '/',
    siteName: site.name,
    title: shareTitle,
    description: shareDescription,
    firstName: 'Łukasz',
    lastName: 'Janicki',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Łukasz Janicki, tester automatyzujący. Zielony pasek testów: wszystkie zaliczone.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: shareTitle,
    description: shareDescription,
    images: ['/og.png'],
  },
  icons: {
    icon: [
      { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-48.png', type: 'image/png', sizes: '48x48' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0d0d0d',
  colorScheme: 'dark',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: site.url,
  inLanguage: 'pl-PL',
  dateModified: '2026-12-18',
  mainEntity: {
    '@type': 'Person',
    '@id': `${site.url}#person`,
    name: site.name,
    alternateName: site.githubHandle,
    url: site.url,
    image: `${site.url}og.png`,
    jobTitle: 'Tester automatyzujący (QA Automation Engineer)',
    worksFor: { '@type': 'Organization', name: 'ING', url: 'https://www.ing.pl/' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Akademia Śląska', address: 'Katowice' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Knurów',
      addressRegion: 'śląskie',
      addressCountry: 'PL',
    },
    email: `mailto:${site.email}`,
    knowsLanguage: ['pl', 'en'],
    knowsAbout: [
      'Testy automatyczne',
      'QA Automation',
      'Java',
      'JUnit',
      'JMeter',
      'Testy API',
      'CI/CD',
      'Spring Boot',
      'Kotlin',
      'REST API',
      'SQL',
      'Docker',
    ],
    award: '3. miejsce, Google Cloud European University Challenge 2026',
    sameAs: [site.github, site.linkedin],
  },
}

// Hero startuje jako "testy w toku" tylko wtedy, gdy animacje są dozwolone.
// Skrypt działa przed pierwszym malowaniem, więc nic nie miga. Gdyby JS
// aplikacji się nie załadował, po 4 s i tak pokazujemy wynik.
const runPendingScript = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('run-pending');setTimeout(function(){d.classList.remove('run-pending')},4000)}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: runPendingScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
