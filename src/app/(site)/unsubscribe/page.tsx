import { Suspense } from 'react'
import type { Metadata } from 'next'
import TokenAction from '@/components/TokenAction'

export const metadata: Metadata = {
  title: 'Unsubscribe',
  robots: { index: false, follow: false },
}

export default function UnsubscribePage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-navy" />}>
      <TokenAction action="unsubscribe" />
    </Suspense>
  )
}
