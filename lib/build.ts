// Dane o buildzie. Moduł wykonuje się podczas generowania statycznego, więc
// wartości trafiają do HTML-a w chwili budowania strony na Vercelu.

const sha = process.env.VERCEL_GIT_COMMIT_SHA ?? ''

export const build = {
  sha: sha.slice(0, 7),
  commitUrl: sha ? `https://github.com/${process.env.VERCEL_GIT_REPO_OWNER ?? 'Mafu2k'}/${process.env.VERCEL_GIT_REPO_SLUG ?? 'lukaszjanicki.dev'}/commit/${sha}` : null,
  date: new Date(),
}

export function buildDate(locale: string): string {
  return build.date.toLocaleDateString(locale === 'pl' ? 'pl-PL' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Warsaw',
  })
}
