'use client'

/**
 * AnimatedContainer
 * =================
 * 
 * Container animado com fade e movimento suave.
 * Ideal para envolver seções de página.
 * 
 * AJUSTES:
 * - delay: Atraso antes da animação (em segundos)
 * - duration: Duração da animação
 * - direction: Direção do movimento (up, down, left, right)
 */

import { motion, useReducedMotion } from 'framer-motion'
import { ReactNode } from 'react'

interface AnimatedContainerProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  once?: boolean // Animar apenas uma vez
}

export default function AnimatedContainer({
  children,
  className = '',
  delay = 0,
  duration = 0.5,
  direction = 'up',
  once = true,
}: AnimatedContainerProps) {
  const prefersReducedMotion = useReducedMotion()

  // Configuração de movimento baseada na direção
  const directionOffset = {
    up: { y: 30 },
    down: { y: -30 },
    left: { x: -40 },
    right: { x: 40 },
    none: {},
  }

  // Se usuário prefere menos movimento, não animamos
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ 
        opacity: 0,
        ...directionOffset[direction]
      }}
      whileInView={{ 
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{ once, margin: '-50px' }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94], // easeOutQuad suave
      }}
    >
      {children}
    </motion.div>
  )
}
