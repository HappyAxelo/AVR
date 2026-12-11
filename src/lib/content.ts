/**
 * Server-side reads from Supabase.
 *
 * The existing AVR Supabase project is reused unchanged: the schema, RLS
 * policies, storage buckets and Edge Functions are all frontend-agnostic and
 * survived the move from Vite to Next.js. Only the UI was rebuilt.
 *
 * These run on the server, so the HTML Next.js sends already contains the
 * articles — which is what makes them indexable and shareable.
 */

import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from './supabase-config'

export interface GalleryImage {
  url: string
  caption: string
}

export interface NewsPost {
  id: string
  title: string
  slug: string
  excerpt: string
  body: string
  cover_image_url: string | null
  gallery: GalleryImage[]
  status: 'draft' | 'published'
  published_at: string | null
}

const REST = `${PUBLIC_SUPABASE_URL}/rest/v1`

async function query<T>(path: string, revalidate = 300): Promise<T[]> {
  try {
    const res = await fetch(`${REST}/${path}`, {
      headers: {
        apikey: PUBLIC_SUPABASE_ANON_KEY,
        Authorization: `Bearer ${PUBLIC_SUPABASE_ANON_KEY}`,
      },
      // Cached and revalidated rather than fetched per visitor: the marketing
      // pages change rarely, and this keeps us well inside the free tier.
      next: { revalidate },
    })
    if (!res.ok) {
      console.error(`Supabase query failed (${res.status}): ${path}`)
      return []
    }
    return (await res.json()) as T[]
  } catch (error) {
    // A backend outage should degrade the page, never break the build.
    console.error('Supabase unreachable:', error)
    return []
  }
}

export async function getLatestPosts(limit = 3): Promise<NewsPost[]> {
  return query<NewsPost>(
    `news_posts?select=*&status=eq.published&order=published_at.desc.nullslast&limit=${limit}`,
  )
}

export async function getAllPosts(): Promise<NewsPost[]> {
  return query<NewsPost>(
    'news_posts?select=*&status=eq.published&order=published_at.desc.nullslast',
  )
}

export async function getPostBySlug(slug: string): Promise<NewsPost | null> {
  const rows = await query<NewsPost>(
    `news_posts?select=*&status=eq.published&slug=eq.${encodeURIComponent(slug)}&limit=1`,
  )
  return rows[0] ?? null
}
