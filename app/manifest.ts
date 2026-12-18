import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Łukasz Janicki – Junior DevOps, Cloud i QA Automation',
    short_name: 'Ł. Janicki',
    lang: 'pl',
    start_url: '/',
    display: 'browser',
    background_color: '#2236d9',
    theme_color: '#2236d9',
    icons: [
      { src: '/favicon-48.png', type: 'image/png', sizes: '48x48' },
      { src: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
  }
}
