/**
 * CAOSTOLOGIA - Sistema de Animações
 * =================================
 * 
 * Componentes animados com Framer Motion para uma experiência imersiva.
 * 
 * CONFIGURAÇÃO DE TIMING:
 * - duration: 0.3-0.5s para transições normais
 * - duration: 0.6-0.8s para efeitos dramáticos
 * - spring: stiffness 100-300, damping 10-30
 */

export * from './variants'
export { default as AnimatedContainer } from './AnimatedContainer'
export { default as AnimatedButton } from './AnimatedButton'
export { default as AnimatedCard } from './AnimatedCard'
export { default as AnimatedText } from './AnimatedText'
export { default as AnimatedInput } from './AnimatedInput'
export { default as PageTransition } from './PageTransition'
export { default as StepTransition } from './StepTransition'
export { default as GlowEffect } from './GlowEffect'
export { default as AnimatedStepIndicator } from './AnimatedStepIndicator'
