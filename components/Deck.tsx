'use client'

import { useEffect, useRef, type ReactNode } from 'react'

// Lista wyróżnionych projektów jako talia kart: każda karta przykleja się
// u góry ekranu, a następna na nią nachodzi. Wysokość karty trafia do CSS,
// żeby karta wyższa od ekranu przykleiła się dopiero, gdy widać jej dół.
export default function Deck({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const items = [...(ref.current?.children ?? [])] as HTMLElement[]
    const observer = new ResizeObserver(entries => {
      for (const e of entries) {
        ;(e.target as HTMLElement).style.setProperty('--h', `${Math.ceil(e.borderBoxSize[0]?.blockSize ?? 0)}px`)
      }
    })
    items.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  )
}
