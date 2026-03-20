import React, { forwardRef } from 'react'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  options: SelectOption[]
  error?: string
  helperText?: string
  required?: boolean
  placeholder?: string
  variant?: 'light' | 'dark'
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      options,
      error,
      helperText,
      required = false,
      placeholder,
      variant = 'light',
      id,
      className = '',
      ...props
    },
    ref
  ) => {
    const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`
    const errorId = error ? `${selectId}-error` : undefined
    const helperId = helperText ? `${selectId}-helper` : undefined
    const ariaDescribedBy = [errorId, helperId].filter(Boolean).join(' ') || undefined

    const isDark = variant === 'dark'

    const baseSelectClasses = isDark
      ? `
        w-full px-4 py-3 rounded-lg
        bg-[#0B0B0D] border text-[#F3EAD8]
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/20
        disabled:opacity-50 disabled:cursor-not-allowed
        appearance-none cursor-pointer
        bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23C6A15B' d='M6 9L1 4h10z'/%3E%3C/svg%3E")] bg-no-repeat bg-[right_1rem_center] bg-[length:12px_12px]
      `
      : `
        w-full px-4 py-3 rounded-lg
        bg-white border text-gray-900
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-gold-400/30
        disabled:opacity-50 disabled:cursor-not-allowed
        appearance-none cursor-pointer
        bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23B8860B' d='M6 9L1 4h10z'/%3E%3C/svg%3E")] bg-no-repeat bg-[right_1rem_center] bg-[length:12px_12px]
      `

    const stateClasses = error
      ? `border-red-400 focus:border-red-500 focus:ring-red-400/30`
      : isDark
        ? `border-[#C6A15B]/15 focus:border-[#C6A15B]/40 hover:border-[#C6A15B]/30`
        : `border-gold-300/50 focus:border-gold-400 hover:border-gold-400/70`

    const selectClasses = `
      ${baseSelectClasses}
      ${stateClasses}
      ${className}
    `.trim().replace(/\s+/g, ' ')

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={selectId}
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

        <select
          ref={ref}
          id={selectId}
          className={selectClasses}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={ariaDescribedBy}
          aria-required={required}
          {...props}
        >
          {placeholder && (
            <option value="" disabled hidden>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
              className={isDark ? 'bg-[#0B0B0D] text-[#F3EAD8]' : 'bg-white text-gray-900'}
            >
              {option.label}
            </option>
          ))}
        </select>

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

Select.displayName = 'Select'

export default Select
