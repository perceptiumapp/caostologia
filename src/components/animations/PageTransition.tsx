'use client'

import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import { ReactNode } from 'react'

interface PageTransitionProps {
  children: ReactNode
  className?: string
  enableGlow?: boolean
}

export default function PageTransition({
  children,
  className = '',
  enableGlow = false,
}: PageTransitionProps) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className={`relative ${className}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: 0.6,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
      >
        {enableGlow && (
          <motion.div
            className="fixed inset-0 pointer-events-none z-50"
            initial={{
              background: 'radial-gradient(circle at 50% 30%, rgba(198, 161, 91, 0.06) 0%, transparent 50%)',
              opacity: 1,
            }}
            animate={{
              opacity: 0,
            }}
            transition={{
              duration: 1.5,
              delay: 0.3,
              ease: 'easeOut',
            }}
          />
        )}

        {children}
      </motion.div>
    </AnimatePresence>
  )
}
