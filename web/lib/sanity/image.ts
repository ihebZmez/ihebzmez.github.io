import {createImageUrlBuilder, type SanityImageSource} from '@sanity/image-url'

import {env} from '../env'

const builder = env.projectId
  ? createImageUrlBuilder({projectId: env.projectId, dataset: env.dataset})
  : null

/** Returns an optimised Sanity CDN URL (auto WebP/AVIF, hotspot-aware crop). */
export function urlForImage(source: SanityImageSource | null | undefined, width = 1600, height?: number) {
  if (!builder || !source) return null
  let image = builder.image(source).width(width).auto('format').fit('crop').quality(80)
  if (height) image = image.height(height)
  return image.url()
}
