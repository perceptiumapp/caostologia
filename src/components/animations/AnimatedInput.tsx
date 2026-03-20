'use client'

/**
 * AnimatedInput
 * =============
 * 
 * Input com micro-interações sutis.
 * Inclui animação de foco e feedback visual.
 */

import { motion, useReducedMotion } from 'framer-motion'
import { InputHTMLAttributes, forwardRef, useState } from 'react'

interface AnimatedInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

const AnimatedInput = forwardRef<HTMLInputElement, AnimatedInputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    const prefersReducedMotion = useReducedMotion()
    const [isFocused, setIsFocused] = useState(false)

    const inputClasses = `
      w-full bg-secondary border text-text rounded-lg px-4 py-3
      text-sm sm:text-base
      placeholder:text-text/30
      transition-colors duration-200
      disabled:opacity-50 disabled:cursor-not-allowed
      ${error 
        ? 'border-red-500 focus:ring-red-500' 
        : 'border-accent/30 focus:border-accent focus:ring-accent'
      }
      focus:outline-none focus:ring-2
    `

    if (prefersReducedMotion) {
      return (
        <div className={className}>
          {label && (
            <label className="block text-sm font-semibold text-text mb-2">
              {label}
              {props.required && <span className="text-accent ml-1">*</span>}
            </label>
          )}
          <input ref={ref} className={inputClasses} {...props} />
          {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
        </div>
      )
    }

    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {label && (
          <motion.label 
            className="block text-sm font-semibold text-text mb-2"
            animate={{
              color: isFocused ? 'rgb(212, 160, 23)' : 'rgb(255, 255, 255)',
            }}
            transition={{ duration: 0.2 }}
          >
            {label}
            {props.required && <span className="text-accent ml-1">*</span>}
          </motion.label>
        )}
        
        <motion.div
          animate={{
            boxShadow: isFocused && !error
              ? '0 0 15px rgba(212, 160, 23, 0.2)'
              : 'none',
          }}
          transition={{ duration: 0.2 }}
          className="rounded-lg"
        >
          <input
            ref={ref}
            className={inputClasses}
            onFocus={(e) => {
              setIsFocused(true)
              props.onFocus?.(e)
            }}
            onBlur={(e) => {
              setIsFocused(false)
              props.onBlur?.(e)
            }}
            {...props}
          />
        </motion.div>
        
        {error && (
          <motion.p
            className="mt-1 text-sm text-red-400"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {error}
          </motion.p>
        )}
      </motion.div>
    )
  }
)

AnimatedInput.displayName = 'AnimatedInput'

export default AnimatedInput
