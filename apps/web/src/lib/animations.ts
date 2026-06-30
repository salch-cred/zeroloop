import { Variants } from 'motion/react'

// Fade up — used for every section entrance
export const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
  },
}

// Stagger container
export const stagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08 } },
}

// Card hover lift
export const cardHover = {
  rest:  { y: 0 },
  hover: { y: -4, boxShadow: '0 0 40px -8px rgba(99,102,241,0.4)',
    transition: { duration: 0.3, ease: 'easeOut' } },
}

// Badge float — the floating status chips
export const badgeFloat: Variants = {
  hidden:  { opacity: 0, scale: 0.8, y: 8 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 20 },
  },
}

// Idle float for product mockup
export const idleFloat = {
  y: [0, -10, 0],
  transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
}

// Blur in
export const blurIn: Variants = {
  hidden:  { opacity: 0, filter: 'blur(8px)' },
  visible: { opacity: 1, filter: 'blur(0px)',
    transition: { duration: 0.7, ease: 'easeOut' } },
}
