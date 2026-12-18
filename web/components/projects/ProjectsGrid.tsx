'use client'

import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import {type ReactNode, useMemo, useRef, useState} from 'react'

import {cn} from '@/lib/format'

gsap.registerPlugin(useGSAP)

export type GridItem = {id: string; category: string | null; content: ReactNode}
export type GridCategory = {slug: string; title: string}

const ALL = 'all'

/** Client-side category filter over server-rendered project cards. */
export function ProjectsGrid({items, categories}: {items: GridItem[]; categories: GridCategory[]}) {
  const [active, setActive] = useState<string>(ALL)
  const grid = useRef<HTMLUListElement>(null)

  const visible = useMemo(
    () => (active === ALL ? items : items.filter((item) => item.category === active)),
    [active, items],
  )

  const counts = useMemo(() => {
    const map = new Map<string, number>()
    for (const item of items) if (item.category) map.set(item.category, (map.get(item.category) ?? 0) + 1)
    return map
  }, [items])

  // Animate the newly visible cards after each filter change (skipped on first render and for reduced motion).
  const firstRender = useRef(true)
  useGSAP(
    () => {
      if (firstRender.current) {
        firstRender.current = false
        return
      }
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-card]',
          {autoAlpha: 0, y: 18},
          {autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.05, clearProps: 'transform'},
        )
      })
      return () => mm.revert()
    },
    {scope: grid, dependencies: [active]},
  )

  return (
    <div>
      {categories.length > 1 ? (
        <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
          {[{slug: ALL, title: 'All'}, ...categories].map((category) => {
            const isActive = active === category.slug
            const count = category.slug === ALL ? items.length : (counts.get(category.slug) ?? 0)
            return (
              <button
                key={category.slug}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(category.slug)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors duration-300',
                  isActive
                    ? 'border-accent/50 bg-accent-soft text-accent'
                    : 'border-line text-fg-soft hover:border-line-strong hover:text-fg',
                )}
              >
                {category.title}
                <span className={cn('font-mono text-[0.7rem]', isActive ? 'text-accent/80' : 'text-muted')}>{count}</span>
              </button>
            )
          })}
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {visible.length} project{visible.length === 1 ? '' : 's'} shown
      </p>

      {visible.length ? (
        <ul ref={grid} className="grid gap-6 sm:grid-cols-2">
          {visible.map((item) => (
            <li key={item.id} data-card>
              {item.content}
            </li>
          ))}
        </ul>
      ) : (
        <div className="card px-6 py-16 text-center text-fg-soft">No projects in this category yet.</div>
      )}
    </div>
  )
}
