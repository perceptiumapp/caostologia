'use client'

import Link from 'next/link'

interface LogoProps {
  className?: string
  showText?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'default' | 'dark'
}

export default function Logo({ className = '', showText = true, size = 'md', variant = 'default' }: LogoProps) {
  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
  }

  const letterSpacing = {
    sm: '0.2em',
    md: '0.25em',
    lg: '0.3em',
    xl: '0.35em',
  }

  return (
    <Link href="/" className={`flex items-center gap-3 group ${className}`}>
      {/* Minimal geometric mark */}
      <div className="relative flex-shrink-0">
        <svg
          width={size === 'sm' ? 24 : size === 'md' ? 28 : size === 'lg' ? 32 : 36}
          height={size === 'sm' ? 24 : size === 'md' ? 28 : size === 'lg' ? 32 : 36}
          viewBox="0 0 40 40"
          fill="none"
          className="transition-all duration-500 group-hover:opacity-90"
        >
          {/* Outer ring */}
          <circle
            cx="20"
            cy="20"
            r="18"
            stroke={variant === 'dark' ? '#8A6A2F' : '#C6A15B'}
            strokeWidth="0.75"
            opacity="0.6"
          />
          {/* Inner structure — abstract reorganization symbol */}
          <line x1="20" y1="6" x2="20" y2="34" stroke={variant === 'dark' ? '#8A6A2F' : '#C6A15B'} strokeWidth="0.5" opacity="0.4" />
          <line x1="6" y1="20" x2="34" y2="20" stroke={variant === 'dark' ? '#8A6A2F' : '#C6A15B'} strokeWidth="0.5" opacity="0.4" />
          {/* Center point */}
          <circle cx="20" cy="20" r="2" fill={variant === 'dark' ? '#A9803A' : '#C6A15B'} opacity="0.8" />
        </svg>
      </div>

      {/* Text */}
      {showText && (
        <span
          className={`${textSizeClasses[size]} font-sans font-medium tracking-[${letterSpacing[size]}] transition-colors duration-300`}
          style={{
            color: variant === 'dark' ? '#8A6A2F' : '#C6A15B',
            letterSpacing: letterSpacing[size],
          }}
        >
          CAOSTOLOGIA
        </span>
      )}
    </Link>
  )
}
