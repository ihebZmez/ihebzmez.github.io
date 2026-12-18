import Image from 'next/image'

import {urlForImage} from '@/lib/sanity/image'
import type {SanityImage as SanityImageType} from '@/types/content'

type Props = {
  image: SanityImageType | null | undefined
  /** Base width requested from the CDN; next/image builds the srcset from it. */
  width?: number
  /** Force an aspect ratio (height = width / ratio). */
  aspectRatio?: number
  sizes?: string
  className?: string
  priority?: boolean
  fallbackAlt?: string
}

/** Renders a Sanity image through the static-export-friendly custom loader. */
export function SanityImage({
  image,
  width = 1600,
  aspectRatio,
  sizes = '100vw',
  className,
  priority = false,
  fallbackAlt = '',
}: Props) {
  if (!image?.asset) return null
  const dims = image.asset.metadata?.dimensions
  const ratio = aspectRatio ?? dims?.aspectRatio ?? 16 / 10
  const height = Math.round(width / ratio)
  const src = urlForImage(image, width, aspectRatio ? height : undefined)
  if (!src) return null

  return (
    <Image
      src={src}
      alt={image.alt ?? fallbackAlt}
      width={width}
      height={height}
      sizes={sizes}
      className={className}
      priority={priority}
      loading={priority ? undefined : 'lazy'}
      placeholder={image.asset.metadata?.lqip ? 'blur' : 'empty'}
      blurDataURL={image.asset.metadata?.lqip ?? undefined}
    />
  )
}
