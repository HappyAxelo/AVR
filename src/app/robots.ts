import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://amperevisionrwanda.netlify.app'

/**
 * Generates /robots.txt.
 *
 * The admin panel and the one-click email links are excluded. This is for
 * tidiness, not security: /admin is gated by Supabase auth, and the confirm
 * and unsubscribe pages do nothing without a valid token.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/admin/', '/confirm', '/unsubscribe'],
    },
    host: SITE_URL,
  }
}
