/**
 * CAOSTOLOGIA — Animation Variants
 * ==================================
 *
 * Animações discretas, elegantes e premium.
 * Movimentos sutis que reforçam a sensação de sistema estruturado.
 */

import { Variants, Transition } from 'framer-motion'

// ============================================================================
// TRANSITIONS
// ============================================================================

export const smoothTransition: Transition = {
  duration: 0.5,
  ease: [0.25, 0.46, 0.45, 0.94],
}

export const springTransition: Transition = {
  type: 'spring',
  stiffness: 180,
  damping: 22,
}

export const dramaticTransition: Transition = {
  duration: 0.8,
  ease: [0.16, 1, 0.3, 1],
}

// ============================================================================
// FADE VARIANTS
// ============================================================================

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: smoothTransition,
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
}

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: smoothTransition,
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2 },
  },
}

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: smoothTransition,
  },
  exit: {
    opacity: 0,
    x: 30,
    transition: { duration: 0.2 },
  },
}

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: smoothTransition,
  },
  exit: {
    opacity: 0,
    x: -30,
    transition: { duration: 0.2 },
  },
}

// ============================================================================
// SCALE VARIANTS
// ============================================================================

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: springTransition,
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    transition: { duration: 0.2 },
  },
}

// ============================================================================
// STAGGER VARIANTS
// ============================================================================

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: smoothTransition,
  },
  exit: {
    opacity: 0,
    y: -8,
  },
}

// ============================================================================
// WIZARD/STEPS
// ============================================================================

export const slideNext: Variants = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 250,
      damping: 28,
    },
  },
  exit: {
    opacity: 0,
    x: -80,
    transition: { duration: 0.2 },
  },
}

export const slidePrev: Variants = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 250,
      damping: 28,
    },
  },
  exit: {
    opacity: 0,
    x: 80,
    transition: { duration: 0.2 },
  },
}

// ============================================================================
// HOVER/TAP
// ============================================================================

export const hoverLift = {
  scale: 1.01,
  y: -1,
  transition: springTransition,
}

export const tapScale = {
  scale: 0.99,
}

export const hoverGlow = {
  boxShadow: '0 0 30px rgba(198, 161, 91, 0.15)',
  transition: { duration: 0.4 },
}

// ============================================================================
// GLOW/EFFECTS
// ============================================================================

export const glowPulse: Variants = {
  initial: {
    boxShadow: '0 0 20px rgba(198, 161, 91, 0.05)',
  },
  animate: {
    boxShadow: [
      '0 0 20px rgba(198, 161, 91, 0.05)',
      '0 0 40px rgba(198, 161, 91, 0.12)',
      '0 0 20px rgba(198, 161, 91, 0.05)',
    ],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// ============================================================================
// LOADING
// ============================================================================

export const spin: Variants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: 'linear',
    },
  },
}

export const loadingDots: Variants = {
  animate: {
    opacity: [0.3, 1, 0.3],
    transition: {
      duration: 1.2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}
