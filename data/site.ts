// Dane wspólne dla obu wersji językowych.

export type Locale = 'pl' | 'en'
export type L10n = Record<Locale, string>

/** Etapy pipeline’u. Ta sama kolejność porządkuje hero, umiejętności i projekty. */
export const stageIds = ['build', 'test', 'scan', 'deploy'] as const
export type StageId = (typeof stageIds)[number]

export const site = {
  url: 'https://lukaszjanicki.dev/',
  name: 'Łukasz Janicki',
  email: 'lukijanicki11@gmail.com',
  phone: '+48 609 533 901',
  phoneHref: 'tel:+48609533901',
  github: 'https://github.com/Mafu2k',
  githubHandle: 'Mafu2k',
  repo: 'https://github.com/Mafu2k/lukaszjanicki.dev',
  linkedin: 'https://www.linkedin.com/in/%C5%82ukasz-janicki-b8647b318',
  linkedinHandle: 'łukasz-janicki-b8647b318',
} as const

/** Ścieżki stron. Polska wersja jest główna, angielska pod /en. */
export const paths: Record<Locale, string> = { pl: '/', en: '/en' }

/** Identyfikatory sekcji, osobne dla każdego języka, żeby kotwice w URL-u były czytelne. */
export const sectionIds = {
  pl: {
    about: 'o-mnie',
    experience: 'doswiadczenie',
    projects: 'projekty',
    pipeline: 'testy-na-zywo',
    skills: 'narzedzia',
    contact: 'kontakt',
  },
  en: { about: 'about', experience: 'experience', projects: 'projects', pipeline: 'live-tests', skills: 'tools', contact: 'contact' },
} as const

export type SectionKey = keyof (typeof sectionIds)['pl']
