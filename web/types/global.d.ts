export {}

declare global {
  interface Window {
    /** Set once GSAP has taken control of reveal animations. */
    __motionReady?: boolean
  }
}
