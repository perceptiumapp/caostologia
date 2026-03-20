'use client'

/**
 * StepTransition
 * ==============
 * 
 * Transição animada entre etapas de um wizard/formulário.
 * Detecta automaticamente a direção (próximo/anterior).
 * 
 * AJUSTES:
 * - Altere stiffness/damping para controlar a "elasticidade"
 * - Reduza o x offset para movimentos mais sutis
 */

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ReactNode, useRef, useEffect } from 'react'

interface StepTransitionProps {
  children: ReactNode
  stepKey: string | number // Chave única para cada step
  direction?: 'forward' | 'backward' | 'auto'
  className?: string
}

export default function StepTransition({
  children,
  stepKey,
  direction = 'auto',
  className = '',
}: StepTransitionProps) {
  const prefersReducedMotion = useReducedMotion()
  const prevKeyRef = useRef(stepKey)

  // Detectar direção automaticamente
  let calculatedDirection = direction
  if (direction === 'auto') {
    const prevKey = Number(prevKeyRef.current)
    const currentKey = Number(stepKey)
    calculatedDirection = currentKey > prevKey ? 'forward' : 'backward'
  }

  useEffect(() => {
    prevKeyRef.current = stepKey
  }, [stepKey])

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  // Offsets de movimento
  const xOffset = 80
  const enterX = calculatedDirection === 'forward' ? xOffset : -xOffset
  const exitX = calculatedDirection === 'forward' ? -xOffset : xOffset

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={stepKey}
        className={className}
        initial={{
          opacity: 0,
          x: enterX,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        exit={{
          opacity: 0,
          x: exitX,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 30,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
