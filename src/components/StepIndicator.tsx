import React from 'react'

export interface Step {
  id: string
  label: string
  description?: string
}

export interface StepIndicatorProps {
  steps: Step[]
  currentStep: number
  className?: string
  onStepClick?: (stepIndex: number) => void
  allowClick?: boolean
}

export default function StepIndicator({
  steps,
  currentStep,
  className = '',
  onStepClick,
  allowClick = false,
}: StepIndicatorProps) {
  const isStepComplete = (stepIndex: number) => stepIndex < currentStep
  const isStepCurrent = (stepIndex: number) => stepIndex === currentStep
  const isStepAccessible = (stepIndex: number) => allowClick && (isStepComplete(stepIndex) || isStepCurrent(stepIndex))

  const handleStepClick = (stepIndex: number) => {
    if (isStepAccessible(stepIndex) && onStepClick) {
      onStepClick(stepIndex)
    }
  }

  return (
    <nav
      className={`w-full ${className}`}
      aria-label="Indicador de progresso"
    >
      <ol
        className="flex items-start w-full relative"
        role="list"
      >
        {steps.map((step, index) => {
          const isComplete = isStepComplete(index)
          const isCurrent = isStepCurrent(index)
          const isAccessible = isStepAccessible(index)
          const stepNumber = index + 1
          const isLast = index === steps.length - 1

          return (
            <li
              key={step.id}
              className={`flex-1 flex flex-col items-center relative ${!isLast ? 'pr-4' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
            >
              {/* Linha conectora - antes do último item */}
              {!isLast && (
                <div
                  className="absolute top-5 left-[calc(50%+1.25rem)] right-0 h-0.5"
                  aria-hidden="true"
                >
                  <div
                    className={`h-full transition-colors duration-300 ${
                      isComplete ? 'bg-accent' : 'bg-secondary'
                    }`}
                  />
                </div>
              )}

              {/* Círculo do passo */}
              <button
                type="button"
                onClick={() => handleStepClick(index)}
                disabled={!isAccessible}
                className={`
                  relative z-10 flex items-center justify-center
                  w-10 h-10 rounded-full
                  transition-all duration-200
                  focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-primary
                  ${isComplete ? 'bg-accent text-primary' : ''}
                  ${isCurrent ? 'bg-accent text-primary ring-4 ring-accent/20' : ''}
                  ${!isComplete && !isCurrent ? 'bg-secondary border-2 border-accent/30 text-text/60' : ''}
                  ${isAccessible ? 'cursor-pointer hover:scale-110' : 'cursor-not-allowed'}
                  disabled:opacity-50
                `.trim().replace(/\s+/g, ' ')}
                aria-label={`Passo ${stepNumber}: ${step.label}${isCurrent ? ' (atual)' : ''}${isComplete ? ' (concluído)' : ''}`}
                aria-disabled={!isAccessible}
              >
                {isComplete ? (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  <span className="font-semibold">{stepNumber}</span>
                )}
              </button>

              {/* Label e descrição */}
              <div className="mt-3 text-center w-full px-2">
                <p
                  className={`
                    text-sm font-semibold
                    ${isCurrent ? 'text-accent' : isComplete ? 'text-text' : 'text-text/60'}
                  `}
                >
                  {step.label}
                </p>
                {step.description && (
                  <p
                    className={`
                      text-xs mt-1
                      ${isCurrent ? 'text-text/80' : 'text-text/50'}
                    `}
                  >
                    {step.description}
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>

      {/* Informação de progresso para screen readers */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Passo {currentStep + 1} de {steps.length}: {steps[currentStep]?.label}
      </div>
    </nav>
  )
}
