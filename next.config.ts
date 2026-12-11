import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  env: {
    /**
     * Evaluated here, in the config, at build time.
     *
     * Reading `new Date()` inside a component breaks prerendering in Next 16,
     * because a value that changes between renders cannot be baked into
     * static HTML. The copyright year only needs to be correct as of the
     * build, so resolving it here keeps the footer fully static.
     */
    BUILD_YEAR: String(new Date().getFullYear()),
  },

  images: {
    remotePatterns: [
      {
        // Cover images and galleries uploaded through the admin panel.
        protocol: 'https',
        hostname: 'vusbutgfaivhodtztsxm.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
}

export default nextConfig
