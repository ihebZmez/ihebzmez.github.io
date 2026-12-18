'use client'

import {Menu, X} from 'lucide-react'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useEffect, useState} from 'react'

import {useActiveSection} from '@/hooks/useActiveSection'
import {useScrolled} from '@/hooks/useScrolled'
import {cn} from '@/lib/format'

export type NavItem = {id: string; label: string}

type Props = {
  brand: string
  items: NavItem[]
  availability?: {isAvailable?: boolean | null; label?: string | null} | null
}

export function Navbar({brand, items, availability}: Props) {
  const pathname = usePathname()
  const isHome = pathname === '/' || pathname === ''
  const scrolled = useScrolled(12)
  const active = useActiveSection(isHome ? items.map((item) => item.id) : [])
  const [open, setOpen] = useState(false)

  // Close the mobile menu on route change (state adjustment during render) and on Escape.
  const [menuPath, setMenuPath] = useState(pathname)
  if (menuPath !== pathname) {
    setMenuPath(pathname)
    setOpen(false)
  }
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const [first, ...rest] = brand.split('.')
  const showBadge = Boolean(availability?.isAvailable && availability.label)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500',
        scrolled || open
          ? 'border-b border-line bg-ink-900/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-ink-950"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="container-page flex h-(--nav-height) items-center justify-between gap-6">
        <Link href="/" className="group font-mono text-sm font-bold tracking-[0.14em] text-fg" aria-label={`${brand} — home`}>
          {first}
          {rest.length ? (
            <>
              <span className="text-accent transition-colors group-hover:text-fg">.</span>
              {rest.join('.')}
            </>
          ) : null}
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {items.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'group relative flex h-9 items-center overflow-hidden rounded-full px-3.5 text-sm transition-colors',
                    isActive ? 'text-fg' : 'text-muted hover:text-fg',
                  )}
                >
                  <span className="relative block overflow-hidden">
                    <span className="block transition-transform duration-300 ease-out-quart group-hover:-translate-y-full">
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 block translate-y-full text-accent transition-transform duration-300 ease-out-quart group-hover:translate-y-0"
                    >
                      {item.label}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent transition-opacity duration-300',
                      isActive ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          {showBadge ? (
            <span className="hidden items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-xs text-fg-soft lg:inline-flex">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {availability?.label}
            </span>
          ) : null}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="container-page h-[calc(100dvh-var(--nav-height))] border-t border-line pt-6 pb-10 md:hidden"
      >
        <ul className="flex flex-col">
          {items.map((item, i) => (
            <li key={item.id} className="border-b border-line">
              <Link
                href={`/#${item.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-5 font-display text-3xl font-semibold text-fg"
              >
                {item.label}
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
              </Link>
            </li>
          ))}
        </ul>
        {showBadge ? (
          <p className="mt-8 inline-flex items-center gap-2 text-sm text-fg-soft">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {availability?.label}
          </p>
        ) : null}
      </div>
    </header>
  )
}
