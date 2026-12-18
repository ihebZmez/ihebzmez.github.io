/**
 * Custom next/image loader compatible with `output: 'export'`.
 * Sanity's image CDN resizes on the fly, giving every image a responsive srcset
 * without a Next.js image server.
 */
export default function sanityImageLoader({
  src,
  width,
  quality,
}: {
  src: string
  width: number
  quality?: number
}): string {
  if (!src.startsWith('https://cdn.sanity.io/')) return src
  const url = new URL(src)
  url.searchParams.set('w', String(width))
  url.searchParams.set('q', String(quality ?? 80))
  url.searchParams.set('auto', 'format')
  // A fixed height from urlForImage would distort resized variants; keep the aspect via fit=max.
  if (url.searchParams.has('h')) {
    const w = Number(new URL(src).searchParams.get('w'))
    const h = Number(url.searchParams.get('h'))
    if (w && h) url.searchParams.set('h', String(Math.round((h / w) * width)))
  }
  return url.toString()
}
