'use client'

/**
 * GlowEffect
 * ==========
 * 
 * Adiciona efeito de brilho dourado pulsante a elementos.
 * Ideal para destaque visual.
 * 
 * AJUSTES:
 * - intensity: 'low' | 'medium' | 'high'
 * - pulseSpeed: Velocidade do pulse em segundos
 */

import { motion, useReducedMotion } from 'framer-motion'
import { ReactNode } from 'react'

interface GlowEffectProps {
  children: ReactNode
  className?: string
  intensity?: 'low' | 'medium' | 'high'
  pulseSpeed?: number
  enabled?: boolean
}

export default function GlowEffect({
  children,
  className = '',
  intensity = 'medium',
  pulseSpeed = 2,
  enabled = true,
}: GlowEffectProps) {
  const prefersReducedMotion = useReducedMotion()

  // Configurações de intensidade
  const glowConfig = {
    low: {
      min: '0 0 10px rgba(212, 160, 23, 0.15)',
      max: '0 0 20px rgba(212, 160, 23, 0.25)',
    },
    medium: {
      min: '0 0 15px rgba(212, 160, 23, 0.2)',
      max: '0 0 35px rgba(212, 160, 23, 0.4)',
    },
    high: {
      min: '0 0 20px rgba(212, 160, 23, 0.3)',
      max: '0 0 50px rgba(212, 160, 23, 0.5)',
    },
  }

  if (prefersReducedMotion || !enabled) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      animate={{
        boxShadow: [
          glowConfig[intensity].min,
          glowConfig[intensity].max,
          glowConfig[intensity].min,
        ],
      }}
      transition={{
        duration: pulseSpeed,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  )
}
