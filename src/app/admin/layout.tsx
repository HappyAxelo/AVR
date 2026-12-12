import type { Metadata } from 'next'
import AdminShell from '@/components/admin/Shell'

/**
 * The admin panel sits outside the (site) route group, so it inherits the
 * document shell but none of the public header, footer or navigation.
 *
 * Every page under here renders entirely in the browser after sign-in, so the
 * HTML Next.js prerenders contains the sign-in form and nothing else — no
 * draft article, enquiry or subscriber can leak into a static file.
 */
export const metadata: Metadata = {
  title: 'Admin',
  // Belt and braces alongside robots.txt: a tool, never a search result.
  robots: { index: false, follow: false, nocache: true },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>
}
