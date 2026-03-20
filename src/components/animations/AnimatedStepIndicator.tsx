'use client'

/**
 * AnimatedStepIndicator
 * =====================
 * 
 * Indicador de progresso animado para wizards.
 * Inclui preenchimento progressivo e transições suaves.
 * 
 * AJUSTES:
 * - Modifique as cores via CSS variables
 * - Ajuste stepDuration para controlar velocidade de transição
 */

import { motion, useReducedMotion } from 'framer-motion'

interface Step {
  id: number
  label: string
}

interface AnimatedStepIndicatorProps {
  steps: Step[]
  currentStep: number
  className?: string
}

export default function AnimatedStepIndicator({
  steps,
  currentStep,
  className = '',
}: AnimatedStepIndicatorProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-center justify-between relative">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.id
          const isCurrent = currentStep === step.id
          const isUpcoming = currentStep < step.id

          return (
            <div 
              key={step.id} 
              className="flex flex-col items-center relative z-10"
              style={{ flex: index === steps.length - 1 ? '0 0 auto' : '1 1 0' }}
            >
              {/* Círculo do step */}
              <motion.div
                className={`
                  w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center
                  font-semibold text-sm sm:text-base border-2 relative
                  ${isCompleted ? 'bg-accent border-accent text-primary' : ''}
                  ${isCurrent ? 'border-accent text-accent bg-primary' : ''}
                  ${isUpcoming ? 'border-accent/30 text-accent/30 bg-primary' : ''}
                `}
                initial={false}
                animate={
                  prefersReducedMotion
                    ? {}
                    : {
                        scale: isCurrent ? [1, 1.1, 1] : 1,
                        boxShadow: isCurrent
                          ? '0 0 20px rgba(212, 160, 23, 0.4)'
                          : isCompleted
                          ? '0 0 10px rgba(212, 160, 23, 0.2)'
                          : 'none',
                      }
                }
                transition={{
                  scale: {
                    duration: 0.3,
                    ease: 'easeOut',
                  },
                  boxShadow: {
                    duration: 0.4,
                  },
                }}
              >
                {isCompleted ? (
                  <motion.svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                    initial={prefersReducedMotion ? {} : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <motion.path
                      d="M5 13l4 4L19 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.svg>
                ) : (
                  step.id
                )}

                {/* Pulse ring para step atual */}
                {isCurrent && !prefersReducedMotion && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-accent"
                    initial={{ scale: 1, opacity: 0.5 }}
                    animate={{
                      scale: [1, 1.4, 1.4],
                      opacity: [0.5, 0, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                  />
                )}
              </motion.div>

              {/* Label */}
              <motion.span
                className={`
                  mt-2 text-xs sm:text-sm text-center max-w-[80px] sm:max-w-none
                  ${isCurrent ? 'text-accent font-semibold' : ''}
                  ${isCompleted ? 'text-accent/80' : ''}
                  ${isUpcoming ? 'text-text/40' : ''}
                `}
                initial={false}
                animate={
                  prefersReducedMotion
                    ? {}
                    : {
                        opacity: isCurrent ? 1 : isCompleted ? 0.8 : 0.4,
                      }
                }
              >
                {step.label}
              </motion.span>

              {/* Linha conectora */}
              {index < steps.length - 1 && (
                <div className="absolute top-4 sm:top-5 left-[calc(50%+20px)] sm:left-[calc(50%+24px)] right-0 h-0.5 -z-10">
                  {/* Background line */}
                  <div className="absolute inset-0 bg-accent/20" />
                  
                  {/* Progress line animada */}
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-accent"
                    initial={{ width: '0%' }}
                    animate={{
                      width: isCompleted ? '100%' : '0%',
                    }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.5,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
