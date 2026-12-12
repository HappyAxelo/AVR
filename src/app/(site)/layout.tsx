import Header from '@/components/Header'
import Footer from '@/components/Footer'

/**
 * Chrome for the public site. Every marketing page sits in this route group;
 * the admin panel deliberately does not, so it gets no public navigation.
 *
 * The group name is in brackets, so it does not appear in any URL.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}
