import 'server-only'

import {cache} from 'react'

import type {HomeData, SiteData} from '@/types/content'

import {sanityFetch} from './sanity/fetch'
import {HOME_QUERY, PROJECT_QUERY, PROJECT_SLUGS_QUERY, SITE_QUERY} from './sanity/queries'

const EMPTY_SITE: SiteData = {settings: null, profile: null}
const EMPTY_HOME: HomeData = {
  experiences: [],
  projects: [],
  categories: [],
  skills: [],
  certifications: [],
  education: [],
}

/** Request-deduplicated loaders (layout + page share one fetch per build). */
export const getSiteData = cache(async (): Promise<SiteData> => (await sanityFetch(SITE_QUERY)) ?? EMPTY_SITE)

export const getHomeData = cache(async (): Promise<HomeData> => {
  const data = await sanityFetch(HOME_QUERY)
  if (!data) return EMPTY_HOME
  return {
    experiences: data.experiences ?? [],
    projects: data.projects ?? [],
    categories: data.categories ?? [],
    skills: data.skills ?? [],
    certifications: data.certifications ?? [],
    education: data.education ?? [],
  }
})

export const getProjectSlugs = cache(async () => {
  const data = await sanityFetch(PROJECT_SLUGS_QUERY)
  return (data ?? []).filter((item): item is {slug: string; _updatedAt: string} => Boolean(item.slug))
})

export const getProject = cache(async (slug: string) => sanityFetch(PROJECT_QUERY, {slug}))
