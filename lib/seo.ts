import type { Metadata, Viewport } from 'next'
import { content } from '@/data/content'
import { paths, site, type Locale } from '@/data/site'

const ogLocale: Record<Locale, string> = { pl: 'pl_PL', en: 'en_GB' }

export const viewport: Viewport = {
  themeColor: '#2236d9',
  colorScheme: 'dark',
}

export function buildMetadata(locale: Locale): Metadata {
  const c = content[locale]
  const other: Locale = locale === 'pl' ? 'en' : 'pl'
  return {
    metadataBase: new URL(site.url),
    title: c.meta.title,
    description: c.meta.description,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    keywords: c.meta.keywords,
    alternates: {
      canonical: paths[locale],
      languages: { pl: paths.pl, en: paths.en, 'x-default': paths.pl },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    openGraph: {
      type: 'profile',
      locale: ogLocale[locale],
      alternateLocale: [ogLocale[other]],
      url: paths[locale],
      siteName: site.name,
      title: c.meta.shareTitle,
      description: c.meta.shareDescription,
      firstName: 'Łukasz',
      lastName: 'Janicki',
      images: [{ url: c.meta.ogImage, width: 1200, height: 630, alt: c.meta.ogImageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: c.meta.shareTitle,
      description: c.meta.shareDescription,
      images: [c.meta.ogImage],
    },
    icons: {
      icon: [
        { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
        { url: '/favicon-48.png', type: 'image/png', sizes: '48x48' },
      ],
      apple: '/apple-touch-icon.png',
    },
  }
}

/** Dane strukturalne dla Google: strona profilowa z osobą jako główną treścią. */
export function jsonLd(locale: Locale) {
  const c = content[locale]
  const url = new URL(paths[locale], site.url).toString()
  const tools = c.skills.areas.flatMap(a => a.tools)
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    name: c.meta.title,
    inLanguage: locale === 'pl' ? 'pl-PL' : 'en',
    dateModified: '2026-12-18',
    mainEntity: {
      '@type': 'Person',
      '@id': `${site.url}#person`,
      name: site.name,
      givenName: 'Łukasz',
      familyName: 'Janicki',
      alternateName: site.githubHandle,
      url: site.url,
      image: new URL(c.meta.ogImage, site.url).toString(),
      jobTitle: c.meta.jobTitle,
      description: c.meta.description,
      email: `mailto:${site.email}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Knurów', addressRegion: 'śląskie', addressCountry: 'PL' },
      workLocation: [
        { '@type': 'Place', name: 'Katowice' },
        { '@type': 'Place', name: 'Gliwice' },
      ],
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Akademia Śląska', address: 'Katowice' },
      award: locale === 'pl' ? '3. miejsce, Google Cloud European University Challenge 2026' : '3rd place, Google Cloud European University Challenge 2026',
      knowsLanguage: ['pl', 'en'],
      knowsAbout: ['DevOps', 'Cloud', 'DevSecOps', 'QA Automation', 'CI/CD', ...tools],
      sameAs: [site.github, site.linkedin],
    },
  }
}
