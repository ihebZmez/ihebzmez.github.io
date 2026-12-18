'use client'

import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Single animation controller per page.
 * - One hero timeline, one ScrollTrigger.batch for every [data-reveal] element,
 *   and one scrubbed trigger for the experience timeline: a handful of instances in total.
 * - Everything runs inside gsap.matchMedia so prefers-reduced-motion is honoured
 *   and every tween/trigger is reverted on unmount.
 */
export function MotionProvider() {
  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const hero = gsap.utils.toArray<HTMLElement>('[data-hero]')
      if (hero.length) {
        gsap.fromTo(
          hero,
          {autoAlpha: 0, y: 26, filter: 'blur(6px)'},
          {autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power3.out', stagger: 0.09, delay: 0.05, clearProps: 'filter'},
        )
      }

      const reveal = gsap.utils.toArray<HTMLElement>('[data-reveal]')
      if (reveal.length) {
        gsap.set(reveal, {autoAlpha: 0, y: 28})
        ScrollTrigger.batch(reveal, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {autoAlpha: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.08, overwrite: true}),
        })
      }

      const progress = document.querySelector<HTMLElement>('[data-timeline-progress]')
      const timeline = document.querySelector<HTMLElement>('[data-timeline]')
      if (progress && timeline) {
        gsap.fromTo(
          progress,
          {scaleY: 0},
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {trigger: timeline, start: 'top 75%', end: 'bottom 60%', scrub: 0.6},
          },
        )
      }
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('[data-hero], [data-reveal]', {autoAlpha: 1, y: 0})
    })

    window.__motionReady = true
    // Images loading after first paint can shift trigger positions.
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh, {once: true})

    return () => {
      window.removeEventListener('load', refresh)
      mm.revert()
    }
  })

  return null
}
