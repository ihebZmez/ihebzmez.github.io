'use client'

import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import {useRef} from 'react'

gsap.registerPlugin(useGSAP)

/** Cycles through role labels with a subtle vertical text transition. */
export function RoleRotator({roles}: {roles: string[]}) {
  const container = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      if (roles.length < 2) return
      const items = gsap.utils.toArray<HTMLElement>('[data-role]', container.current)
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(items, {yPercent: 110, autoAlpha: 0})
        gsap.set(items[0]!, {yPercent: 0, autoAlpha: 1})
        const tl = gsap.timeline({repeat: -1})
        items.forEach((item, i) => {
          const next = items[(i + 1) % items.length]!
          tl.to(item, {yPercent: -110, autoAlpha: 0, duration: 0.6, ease: 'power3.inOut'}, '+=2.4').fromTo(
            next,
            {yPercent: 110, autoAlpha: 0},
            {yPercent: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.inOut', immediateRender: false},
            '<',
          )
        })
        // Pause when the tab is hidden to save battery.
        const onVisibility = () => (document.hidden ? tl.pause() : tl.resume())
        document.addEventListener('visibilitychange', onVisibility)
        return () => document.removeEventListener('visibilitychange', onVisibility)
      })

      return () => mm.revert()
    },
    {scope: container, dependencies: [roles.join('|')]},
  )

  if (!roles.length) return null

  return (
    <span ref={container} className="relative inline-grid overflow-hidden align-bottom" aria-live="off">
      <span className="sr-only">{roles.join(', ')}</span>
      {roles.map((role, i) => (
        <span
          key={role}
          data-role
          aria-hidden="true"
          className="col-start-1 row-start-1 whitespace-nowrap text-accent"
          style={i === 0 ? undefined : {visibility: 'hidden'}}
        >
          {role}
        </span>
      ))}
    </span>
  )
}
