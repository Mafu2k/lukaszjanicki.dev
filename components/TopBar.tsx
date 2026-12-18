'use client'

import { useEffect, useRef, useState } from 'react'

interface NavItem {
  id: string
  label: string
}

interface Props {
  brand: string
  homeHref: string
  items: NavItem[]
  labels: { nav: string; menu: string; close: string }
  lang: { href: string; short: string; label: string; hrefLang: string }
  consoleNote: string
}

// Górny pasek: nawigacja, przełącznik języka i postęp przewijania podzielony
// na odcinki, po jednym na sekcję, jak etapy pipeline’u.
export default function TopBar({ brand, homeHref, items, labels, lang, consoleNote }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [tone, setTone] = useState<'hero' | 'dark' | null>('hero')
  const [active, setActive] = useState('')
  const segRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    let frame = 0
    // Odcinki zmieniają się co klatkę, więc piszę prosto do stylu, bez stanu Reacta.
    const update = () => {
      frame = 0
      const head = 64
      const sheetBox = document.querySelector('.sheet')?.getBoundingClientRect()
      items.forEach((item, i) => {
        const el = document.getElementById(item.id)
        const seg = segRefs.current[i]
        if (!el || !seg) return
        let p: number
        if (sheetBox && !el.closest('.sheet')) {
          // Kontakt leży pod arkuszem i odsłania się, gdy arkusz odjeżdża w górę.
          p = Math.min(1, Math.max(0, 1 - sheetBox.bottom / window.innerHeight))
        } else {
          const top = el.getBoundingClientRect().top - head
          p = Math.min(1, Math.max(0, -top / Math.max(1, el.offsetHeight - window.innerHeight * 0.5)))
        }
        seg.style.transform = `scaleX(${p})`
      })
      if (sheetBox && sheetBox.bottom < window.innerHeight * 0.5) setActive(items[items.length - 1].id)
      setScrolled(window.scrollY > 24)
      // Pasek zmienia kolory nad ciemnym tłem: hero, log testów i kontakt.
      // Hero zostaje pod spodem (arkusz z treścią na nie nachodzi), więc sprawdzam krawędzie arkusza.
      const y = 32
      const sheet = document.querySelector('.sheet')?.getBoundingClientRect()
      // Nad kontaktem (ten sam niebieski co hero) pasek jest przezroczysty jak w hero.
      if (!sheet || sheet.top > y || sheet.bottom <= y) setTone('hero')
      else if (
        [...document.querySelectorAll('.sheet [data-tone="dark"]')].some(el => {
          const r = el.getBoundingClientRect()
          return r.top <= y && r.bottom > y
        })
      )
        setTone('dark')
      else setTone(null)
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
      // Kontakt jest przykryty arkuszem, więc IntersectionObserver widziałby go za wcześnie.
      entries => entries.forEach(e => e.isIntersecting && e.target.closest('.sheet') && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    items.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })

    console.log('%c✓ build ✓ test ✓ scan ✓ deploy%c\n%s', 'color:#2236d9;font-weight:bold', 'color:inherit', consoleNote)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('keydown', onKey)
      observer.disconnect()
    }
  }, [items, consoleNote])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <header
      className={`topbar${scrolled ? ' topbar--solid' : ''}${menuOpen ? ' topbar--open' : ''}`}
      data-tone={tone && !menuOpen ? tone : undefined}
    >
      <div className="topbar-in">
        <a href={homeHref} className="brand" onClick={close}>
          {brand}
        </a>
        <nav className="nav" aria-label={labels.nav}>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="nav-list"
            onClick={() => setMenuOpen(o => !o)}
          >
            {menuOpen ? labels.close : labels.menu}
          </button>
          <ul id="nav-list" className="nav-list">
            {items.map(s => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={active === s.id ? 'location' : undefined} onClick={close}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="lang" href={lang.href} hrefLang={lang.hrefLang} lang={lang.hrefLang}>
          {lang.short}
          <span className="sr-only">, {lang.label}</span>
        </a>
      </div>
      <div className="segments" aria-hidden="true">
        {items.map((s, i) => (
          <span key={s.id} className="segment" data-active={active === s.id || undefined}>
            <span
              ref={el => {
                segRefs.current[i] = el
              }}
              className="segment-fill"
            />
          </span>
        ))}
      </div>
    </header>
  )
}
