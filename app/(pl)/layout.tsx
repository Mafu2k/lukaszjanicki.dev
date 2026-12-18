import type { ReactNode } from 'react'
import RootDocument from '@/components/RootDocument'
import { buildMetadata } from '@/lib/seo'

export { viewport } from '@/lib/seo'
export const metadata = buildMetadata('pl')

export default function PolishLayout({ children }: { children: ReactNode }) {
  return (
    <RootDocument locale="pl" lang="pl">
      {children}
    </RootDocument>
  )
}
