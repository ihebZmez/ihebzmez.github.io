import 'server-only'

import type {QueryParams} from 'next-sanity'

import {isSanityConfigured} from '../env'
import {client} from './client'

let warned = false

/**
 * Fetches content from Sanity at build time.
 * Returns `null` when Sanity is not configured so the site can still build locally;
 * set REQUIRE_SANITY=true in CI to fail instead.
 */
export async function sanityFetch<const QueryString extends string>(
  query: QueryString,
  params: QueryParams = {},
) {
  if (!isSanityConfigured || !client) {
    if (!warned) {
      warned = true
      console.warn(
        '[sanity] NEXT_PUBLIC_SANITY_PROJECT_ID is not set — rendering the site without CMS content.',
      )
    }
    return null
  }

  try {
    return await client.fetch(query, params)
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    throw new Error(`[sanity] Failed to fetch content: ${message}`, {cause: error})
  }
}
