import 'server-only'

import {createClient, type SanityClient} from 'next-sanity'

import {env, isSanityConfigured} from '../env'

/**
 * Read-only Sanity client used exclusively at build time.
 * `perspective: 'published'` guarantees drafts never reach the static site.
 */
export const client: SanityClient | null = isSanityConfigured
  ? createClient({
      projectId: env.projectId,
      dataset: env.dataset,
      apiVersion: env.apiVersion,
      useCdn: false,
      perspective: 'published',
      token: env.readToken,
      stega: false,
    })
  : null
