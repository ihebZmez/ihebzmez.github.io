import {ArrowLeft} from 'lucide-react'
import Link from 'next/link'

export const metadata = {title: 'Page not found', robots: {index: false}}

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center pt-(--nav-height)">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="container-page">
        <p className="eyebrow mb-4">Error 404</p>
        <h1 className="font-display text-5xl font-semibold tracking-tight text-fg sm:text-6xl">Page not found</h1>
        <p className="mt-5 max-w-md text-fg-soft">The page you are looking for doesn&apos;t exist or has been moved.</p>
        <Link href="/" className="btn-primary mt-10">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back home
        </Link>
      </div>
    </section>
  )
}
