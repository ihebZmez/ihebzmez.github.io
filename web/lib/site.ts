import type {Profile, Settings} from '@/types/content'

import {env} from './env'

/** Fallbacks used only when the CMS has no value yet. */
export const FALLBACK = {
  name: 'Iheb Zmerli',
  headline: 'Full-Stack Developer | Software Solutions & DevOps Engineer',
  brand: 'IHEB.DEV',
  description:
    'Portfolio of Iheb Zmerli — full-stack developer and DevOps engineer building SaaS platforms, business applications and the infrastructure that runs them.',
} as const

export function absoluteUrl(path = '/') {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${env.siteUrl}${env.basePath}${normalized}`
}

export function siteTitle(settings: Settings | null, profile: Profile | null) {
  return settings?.siteTitle || `${profile?.fullName || FALLBACK.name} — ${FALLBACK.headline}`
}

export function siteDescription(settings: Settings | null) {
  return settings?.siteDescription || FALLBACK.description
}
