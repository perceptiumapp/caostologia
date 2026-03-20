import React from 'react'

export interface ButtonPrimaryProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline'
  children: React.ReactNode
  isLoading?: boolean
}

export default function ButtonPrimary({
  variant = 'default',
  children,
  disabled,
  isLoading = false,
  className = '',
  ...props
}: ButtonPrimaryProps) {
  const isDisabled = disabled || isLoading

  const baseClasses = `
    inline-flex items-center justify-center
    px-6 py-3 rounded-lg font-semibold
    transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary
    disabled:opacity-50 disabled:cursor-not-allowed
    min-w-[120px]
  `

  const variantClasses = {
    default: `
      bg-accent text-primary
      hover:bg-gold-400 hover:shadow-accent-lg
      active:bg-gold-600
      focus:ring-accent
    `,
    outline: `
      border-2 border-accent text-accent bg-transparent
      hover:bg-accent hover:text-primary hover:shadow-accent-lg
      active:bg-gold-600 active:border-gold-600
      focus:ring-accent
    `,
  }

  const classes = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${className}
  `.trim().replace(/\s+/g, ' ')

  return (
    <button
      type="button"
      className={classes}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-busy={isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <svg
            className="animate-spin -ml-1 mr-3 h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>Carregando...</span>
        </>
      ) : (
        children
      )}
    </button>
  )
}
