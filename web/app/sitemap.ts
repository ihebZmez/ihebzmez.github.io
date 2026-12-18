import type {MetadataRoute} from 'next'

import {getProjectSlugs} from '@/lib/data'
import {absoluteUrl} from '@/lib/site'

export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjectSlugs()
  return [
    {url: absoluteUrl('/'), changeFrequency: 'monthly', priority: 1},
    ...projects.map((project) => ({
      url: absoluteUrl(`/projects/${project.slug}/`),
      lastModified: project._updatedAt,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ]
}
