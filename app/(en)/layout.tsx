import type { ReactNode } from 'react'
import RootDocument from '@/components/RootDocument'
import { buildMetadata } from '@/lib/seo'

export { viewport } from '@/lib/seo'
export const metadata = buildMetadata('en')

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <RootDocument locale="en" lang="en">
      {children}
    </RootDocument>
  )
}
