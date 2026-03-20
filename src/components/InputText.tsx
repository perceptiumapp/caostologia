import React, { forwardRef } from 'react'

export interface InputTextProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  required?: boolean
  variant?: 'light' | 'dark'
}

const InputText = forwardRef<HTMLInputElement, InputTextProps>(
  (
    {
      label,
      error,
      helperText,
      required = false,
      variant = 'light',
      id,
      className = '',
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`
    const errorId = error ? `${inputId}-error` : undefined
    const helperId = helperText ? `${inputId}-helper` : undefined
    const ariaDescribedBy = [errorId, helperId].filter(Boolean).join(' ') || undefined

    const isDark = variant === 'dark'

    const baseInputClasses = isDark
      ? `
        w-full px-4 py-3 rounded-lg
        bg-[#0B0B0D] border text-[#F3EAD8]
        placeholder:text-[#A7A29A]/50
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/20
        disabled:opacity-50 disabled:cursor-not-allowed
      `
      : `
        w-full px-4 py-3 rounded-lg
        bg-white border text-gray-900
        placeholder:text-gray-400
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-gold-400/30
        disabled:opacity-50 disabled:cursor-not-allowed
      `

    const stateClasses = error
      ? `border-red-400 focus:border-red-500 focus:ring-red-400/30`
      : isDark
        ? `border-[#C6A15B]/15 focus:border-[#C6A15B]/40 hover:border-[#C6A15B]/30`
        : `border-gold-300/50 focus:border-gold-400 hover:border-gold-400/70`

    const inputClasses = `
      ${baseInputClasses}
      ${stateClasses}
      ${className}
    `.trim().replace(/\s+/g, ' ')

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className={`block text-sm font-semibold mb-2 ${isDark ? 'text-[#F3EAD8]/80' : 'text-gray-700'}`}
          >
            {label}
            {required && (
              <span className="text-accent ml-1" aria-label="obrigatório">
                *
              </span>
            )}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          type="text"
          className={inputClasses}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={ariaDescribedBy}
          aria-required={required}
          {...props}
        />

        {error && (
          <p
            id={errorId}
            className="mt-2 text-sm text-red-600"
            role="alert"
            aria-live="polite"
          >
            {error}
          </p>
        )}

        {helperText && !error && (
          <p
            id={helperId}
            className={`mt-2 text-sm ${isDark ? 'text-[#A7A29A]/60' : 'text-gray-500'}`}
          >
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

InputText.displayName = 'InputText'

export default InputText
