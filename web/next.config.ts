import type {NextConfig} from 'next'

/**
 * Static export for GitHub Pages.
 * - `output: 'export'` writes the complete site to /out at build time.
 * - `trailingSlash` makes every route a folder with index.html (GitHub Pages friendly).
 * - Images are resized by Sanity's CDN through a custom loader (no image server needed).
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: basePath || undefined,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    loader: 'custom',
    loaderFile: './lib/sanity/image-loader.ts',
  },
}

export default nextConfig
