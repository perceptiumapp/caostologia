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

  const imgSize = {
    sm: 24,
    md: 32,
    lg: 40,
    xl: 48,
  }

  return (
    <Link href="/" className={`flex items-center gap-3 group ${className}`}>
      {/* Logo image */}
      <div className="relative flex-shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.png"
          alt="Caostologia"
          width={imgSize[size]}
          height={imgSize[size]}
          className="transition-all duration-500 group-hover:opacity-90 drop-shadow-[0_0_8px_rgba(198,161,91,0.3)]"
          style={{
            filter: variant === 'dark' ? 'brightness(0.7)' : 'none',
          }}
        />
      </div>

      {/* Text */}
      {showText && (
        <span
          className={`${textSizeClasses[size]} font-sans font-medium transition-colors duration-300`}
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
