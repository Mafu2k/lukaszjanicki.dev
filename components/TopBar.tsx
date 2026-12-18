'use client'

import { useEffect, useRef, useState } from 'react'

const SECTIONS = [
  { id: 'o-mnie', label: 'O mnie' },
  { id: 'doswiadczenie', label: 'Doświadczenie' },
  { id: 'projekty', label: 'Projekty' },
  { id: 'kontakt', label: 'Kontakt' },
]

// Górny pasek: nawigacja i postęp przewijania w formie paska testów.
export default function TopBar({ email }: { email: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const progressRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let frame = 0
    // Pasek postępu zmienia się przy każdej klatce przewijania, więc piszemy
    // bezpośrednio do stylu zamiast przez stan Reacta.
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`
      setScrolled(window.scrollY > 24)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)

    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })

    console.log(
      `%c✓ Wszystkie testy zaliczone.%c\nSzukasz testera, który czyta też konsolę? ${email}`,
      'color:#4af0c4;font-weight:bold;font-size:14px',
      'color:inherit',
    )

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('keydown', onKey)
      observer.disconnect()
    }
  }, [email])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <div className={`topbar${scrolled ? ' topbar--solid' : ''}${menuOpen ? ' topbar--open' : ''}`}>
      <div className="topbar-in">
        <a href="#top" className="brand" onClick={close}>
          Łukasz Janicki
        </a>
        <nav className="nav" aria-label="Sekcje strony">
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="nav-list"
            onClick={() => setMenuOpen(o => !o)}
          >
            {menuOpen ? 'Zamknij' : 'Menu'}
          </button>
          <ul id="nav-list" className="nav-list">
            {SECTIONS.map(s => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={active === s.id ? 'location' : undefined} onClick={close}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <span ref={progressRef} className="progress" aria-hidden="true" />
    </div>
  )
}
