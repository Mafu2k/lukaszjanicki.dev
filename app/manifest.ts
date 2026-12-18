import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Łukasz Janicki – Tester automatyzujący',
    short_name: 'Ł. Janicki',
    lang: 'pl',
    start_url: '/',
    display: 'browser',
    background_color: '#0d0d0d',
    theme_color: '#0d0d0d',
    icons: [
      { src: '/favicon-48.png', type: 'image/png', sizes: '48x48' },
      { src: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
  }
}
