'use client'

/**
 * AnimatedCard
 * ============
 * 
 * Card com animação de entrada e interações de hover.
 * Perfeito para grids de conteúdo.
 * 
 * AJUSTES:
 * - hoverEffect: Tipo de efeito no hover
 * - delay: Atraso para stagger em listas
 */

import { motion, useReducedMotion } from 'framer-motion'
import { ReactNode } from 'react'

interface AnimatedCardProps {
  children: ReactNode
  className?: string
  delay?: number
  hoverEffect?: 'lift' | 'glow' | 'border' | 'none'
  onClick?: () => void
}

export default function AnimatedCard({
  children,
  className = '',
  delay = 0,
  hoverEffect = 'lift',
  onClick,
}: AnimatedCardProps) {
  const prefersReducedMotion = useReducedMotion()

  const baseClasses = `
    bg-secondary border border-accent/20 rounded-lg p-6
    transition-colors duration-300
  `

  // Configurações de hover
  const hoverConfigs = {
    lift: {
      y: -5,
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
    },
    glow: {
      boxShadow: '0 0 30px rgba(212, 160, 23, 0.3)',
      borderColor: 'rgba(212, 160, 23, 0.5)',
    },
    border: {
      borderColor: 'rgba(212, 160, 23, 0.6)',
    },
    none: {},
  }

  if (prefersReducedMotion) {
    return (
      <div 
        className={`${baseClasses} ${className}`}
        onClick={onClick}
      >
        {children}
      </div>
    )
  }

  return (
    <motion.div
      className={`${baseClasses} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{
        duration: 0.4,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={hoverConfigs[hoverEffect]}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : undefined }}
    >
      {children}
    </motion.div>
  )
}
