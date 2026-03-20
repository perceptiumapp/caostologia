'use client'

/**
 * AnimatedText
 * ============
 * 
 * Texto com animação de entrada elegante.
 * Suporta animação por palavras ou caracteres.
 * 
 * AJUSTES:
 * - type: 'words' para animar palavra por palavra
 * - staggerDelay: Tempo entre cada elemento
 */

import { motion, useReducedMotion } from 'framer-motion'
import { ReactNode } from 'react'

interface AnimatedTextProps {
  children: ReactNode
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
  delay?: number
  type?: 'fade' | 'slide' | 'words'
}

export default function AnimatedText({
  children,
  className = '',
  as = 'p',
  delay = 0,
  type = 'fade',
}: AnimatedTextProps) {
  const prefersReducedMotion = useReducedMotion()
  const Tag = as

  if (prefersReducedMotion) {
    return <Tag className={className}>{children}</Tag>
  }

  // Animação por palavras
  if (type === 'words' && typeof children === 'string') {
    const words = children.split(' ')
    
    return (
      <Tag className={className}>
        {words.map((word, index) => (
          <motion.span
            key={index}
            className="inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: delay + index * 0.05,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            {word}&nbsp;
          </motion.span>
        ))}
      </Tag>
    )
  }

  // Animação padrão
  const variants = {
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
    },
    slide: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
    },
  }

  const MotionTag = motion[as] as typeof motion.p

  return (
    <MotionTag
      className={className}
      initial={variants[type === 'words' ? 'fade' : type].initial}
      whileInView={variants[type === 'words' ? 'fade' : type].animate}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {children}
    </MotionTag>
  )
}
