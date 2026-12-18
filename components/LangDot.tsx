const LANG_COLORS: Record<string, string> = {
  Java: '#f0a040',
  Kotlin: '#a97bff',
  'C#': '#b77ce0',
  JavaScript: '#e8d44d',
  TypeScript: '#5b9bf0',
  Python: '#6aa6e0',
  PHP: '#9aa0e0',
  HTML: '#f0785a',
  Figma: '#c08bff',
}

export default function LangDot({ lang }: { lang: string }) {
  return <span className="dot" style={{ background: LANG_COLORS[lang] ?? 'var(--accent)' }} aria-hidden="true" />
}
