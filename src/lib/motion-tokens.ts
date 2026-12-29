export const ATRIO_MOTION = {
  duration: {
    press: 0.11,
    fast: 0.22,
    base: 0.48,
    editorial: 0.78,
    cinematic: 1.05,
  },
  ease: {
    editorial: "expo.out",
    grace: "power3.out",
    breathe: "power2.inOut",
  },
  stagger: {
    words: 0.052,
    items: 0.045,
  },
} as const;
