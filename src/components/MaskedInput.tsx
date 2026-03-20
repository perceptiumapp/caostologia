'use client'

import React, { forwardRef, useCallback } from 'react'
import { applyMask, isValidCPF, isValidPhone, isValidCEP, isValidEmail } from '@/lib/masks'

type MaskType = 'cpf' | 'phone' | 'cep' | 'date' | 'name' | 'email' | 'none'

export interface MaskedInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label?: string
  error?: string
  helperText?: string
  required?: boolean
  mask?: MaskType
  onChange?: (value: string, isValid: boolean) => void
  showValidation?: boolean
  variant?: 'light' | 'dark'
}

const MaskedInput = forwardRef<HTMLInputElement, MaskedInputProps>(
  (
    {
      label,
      error,
      helperText,
      required = false,
      mask = 'none',
      onChange,
      showValidation = false,
      variant = 'light',
      id,
      className = '',
      value = '',
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`
    const errorId = error ? `${inputId}-error` : undefined
    const helperId = helperText ? `${inputId}-helper` : undefined
    const ariaDescribedBy = [errorId, helperId].filter(Boolean).join(' ') || undefined

    // Validar valor
    const validateValue = useCallback((val: string): boolean => {
      if (!val) return !required
      
      switch (mask) {
        case 'cpf':
          return isValidCPF(val)
        case 'phone':
          return isValidPhone(val)
        case 'cep':
          return isValidCEP(val)
        case 'email':
          return isValidEmail(val)
        default:
          return true
      }
    }, [mask, required])

    // Handler de mudança com máscara
    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      let newValue = e.target.value
      
      // Aplicar máscara
      if (mask !== 'none' && mask !== 'email') {
        newValue = applyMask(newValue, mask)
      }
      
      const isValid = validateValue(newValue)
      onChange?.(newValue, isValid)
    }, [mask, onChange, validateValue])

    // Determinar se o valor atual é válido
    const currentValue = String(value)
    const isValid = currentValue ? validateValue(currentValue) : true
    const showValidIndicator = showValidation && currentValue && !error

    // Placeholder baseado na máscara
    const getPlaceholder = (): string => {
      if (props.placeholder) return props.placeholder
      switch (mask) {
        case 'cpf':
          return '000.000.000-00'
        case 'phone':
          return '(00) 00000-0000'
        case 'cep':
          return '00000-000'
        case 'date':
          return 'DD/MM/AAAA'
        case 'email':
          return 'email@exemplo.com'
        default:
          return ''
      }
    }

    // Input mode para teclado numérico em mobile
    const getInputMode = (): React.InputHTMLAttributes<HTMLInputElement>['inputMode'] => {
      switch (mask) {
        case 'cpf':
        case 'phone':
        case 'cep':
        case 'date':
          return 'numeric'
        case 'email':
          return 'email'
        default:
          return 'text'
      }
    }

    const isDark = variant === 'dark'

    const baseClasses = isDark
      ? `
        w-full px-4 py-3 rounded-lg
        bg-[#0B0B0D] border text-[#F3EAD8]
        placeholder:text-[#A7A29A]/50
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/20
        disabled:opacity-50 disabled:cursor-not-allowed
        pr-10
      `
      : `
        w-full px-4 py-3 rounded-lg
        bg-white border text-gray-900
        placeholder:text-gray-400
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-gold-400/30
        disabled:opacity-50 disabled:cursor-not-allowed
        pr-10
      `

    const stateClasses = error
      ? 'border-red-400 focus:border-red-500 focus:ring-red-400/30'
      : showValidIndicator && isValid
        ? 'border-green-400 focus:border-green-500 focus:ring-green-400/30'
        : isDark
          ? 'border-[#C6A15B]/15 focus:border-[#C6A15B]/40 hover:border-[#C6A15B]/30'
          : 'border-gold-300/50 focus:border-gold-400 hover:border-gold-400/70'

    return (
      <div className={`w-full ${className}`}>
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

        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={mask === 'email' ? 'email' : 'text'}
            className={`${baseClasses} ${stateClasses}`}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={ariaDescribedBy}
            aria-required={required}
            value={value}
            onChange={handleChange}
            placeholder={getPlaceholder()}
            inputMode={getInputMode()}
            autoComplete={mask === 'email' ? 'email' : props.autoComplete}
            {...props}
          />
          
          {/* Indicador de validação */}
          {showValidIndicator && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              {isValid ? (
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </div>
          )}
        </div>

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

MaskedInput.displayName = 'MaskedInput'

export default MaskedInput
