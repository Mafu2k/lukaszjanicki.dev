import type { MetadataRoute } from 'next'
import { paths, site } from '@/data/site'

const languages = {
  pl: new URL(paths.pl, site.url).toString(),
  en: new URL(paths.en, site.url).toString(),
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-18')
  return [
    { url: languages.pl, lastModified, changeFrequency: 'monthly', priority: 1, alternates: { languages } },
    { url: languages.en, lastModified, changeFrequency: 'monthly', priority: 0.8, alternates: { languages } },
  ]
}
