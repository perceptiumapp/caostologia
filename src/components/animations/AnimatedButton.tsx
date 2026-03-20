'use client'

/**
 * AnimatedButton
 * ==============
 * 
 * Botão com micro-interações suaves.
 * Inclui hover lift, tap feedback e glow opcional.
 * 
 * AJUSTES:
 * - enableGlow: Adiciona efeito de brilho no hover
 * - scale: Intensidade do efeito de escala
 */

import { motion, useReducedMotion } from 'framer-motion'
import { ReactNode } from 'react'

interface AnimatedButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  enableGlow?: boolean
  isLoading?: boolean
  disabled?: boolean
  className?: string
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
}

export default function AnimatedButton({
  children,
  className = '',
  variant = 'primary',
  enableGlow = true,
  isLoading = false,
  disabled,
  type = 'button',
  onClick,
}: AnimatedButtonProps) {
  const prefersReducedMotion = useReducedMotion()

  // Classes base por variante
  const variantClasses = {
    primary: `bg-accent text-primary font-semibold px-6 py-3 rounded-lg
              hover:bg-accent-light active:bg-accent-dark
              disabled:opacity-50 disabled:cursor-not-allowed`,
    secondary: `border-2 border-accent text-accent font-semibold px-6 py-3 rounded-lg
                hover:bg-accent hover:text-primary
                disabled:opacity-50 disabled:cursor-not-allowed`,
    ghost: `text-text font-semibold px-6 py-3 rounded-lg
            hover:text-accent hover:bg-secondary/50
            disabled:opacity-50 disabled:cursor-not-allowed`,
  }

  // Se animação reduzida, renderiza botão simples
  if (prefersReducedMotion) {
    return (
      <button
        type={type}
        className={`${variantClasses[variant]} transition-colors ${className}`}
        disabled={disabled || isLoading}
        onClick={onClick}
      >
        {isLoading ? <LoadingSpinner /> : children}
      </button>
    )
  }

  return (
    <motion.button
      type={type}
      className={`${variantClasses[variant]} ${className}`}
      disabled={disabled || isLoading}
      onClick={onClick}
      // Hover: lift sutil + glow opcional
      whileHover={
        disabled
          ? {}
          : {
              scale: 1.02,
              y: -2,
              boxShadow: enableGlow
                ? '0 0 25px rgba(212, 160, 23, 0.35)'
                : undefined,
            }
      }
      // Tap: feedback de clique
      whileTap={
        disabled
          ? {}
          : {
              scale: 0.98,
              y: 0,
            }
      }
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 25,
      }}
    >
      {isLoading ? <LoadingSpinner /> : children}
    </motion.button>
  )
}

// Spinner de loading animado
function LoadingSpinner() {
  return (
    <motion.div
      className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
      animate={{ rotate: 360 }}
      transition={{
        duration: 0.8,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  )
}
