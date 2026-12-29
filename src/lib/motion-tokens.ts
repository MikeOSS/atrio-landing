export const VOCARE_MOTION = {
  duration: {
    instant: 0.16,
    fast: 0.28,
    base: 0.56,
    editorial: 0.84,
    cinematic: 1.15,
  },
  ease: {
    editorial: "expo.out",
    grace: "power3.out",
    breathe: "power2.inOut",
  },
  stagger: {
    words: 0.055,
    items: 0.09,
  },
} as const;
