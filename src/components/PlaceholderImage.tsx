'use client'

import { useState, useEffect } from 'react'

interface PlaceholderImageProps {
  src?: string
  alt: string
  className?: string
  aspectRatio?: 'video' | 'square' | 'portrait' | 'tall' | 'wide'
  icon?: 'symbol' | 'book' | 'star' | 'eye' | 'flame' | 'mind' | 'none'
  overlay?: boolean | 'strong' | 'subtle'
  priority?: boolean
  border?: boolean | 'subtle' | 'accent' | 'none'
}

const icons = {
  symbol: (
    <svg className="w-16 h-16 sm:w-20 sm:h-20" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="50" cy="50" r="40" />
      <circle cx="50" cy="50" r="25" />
      <circle cx="50" cy="50" r="10" />
      <line x1="50" y1="10" x2="50" y2="90" />
      <line x1="10" y1="50" x2="90" y2="50" />
    </svg>
  ),
  book: (
    <svg className="w-16 h-16 sm:w-20 sm:h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  star: (
    <svg className="w-16 h-16 sm:w-20 sm:h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  ),
  eye: (
    <svg className="w-16 h-16 sm:w-20 sm:h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ),
  flame: (
    <svg className="w-16 h-16 sm:w-20 sm:h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
    </svg>
  ),
  mind: (
    <svg className="w-16 h-16 sm:w-20 sm:h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  none: null,
}

export default function PlaceholderImage({
  src,
  alt,
  className = '',
  aspectRatio = 'video',
  icon = 'symbol',
  overlay = true,
  border = 'subtle',
}: PlaceholderImageProps) {
  const [imageError, setImageError] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageSrc, setImageSrc] = useState<string | null>(null)

  // Verificar se a imagem existe antes de tentar carregá-la
  useEffect(() => {
    if (!src) {
      setImageError(true)
      return
    }

    // Reset states quando src muda
    setImageError(false)
    setImageLoaded(false)
    setImageSrc(src)
  }, [src])

  const aspectClasses = {
    video: 'aspect-video',
    square: 'aspect-square',
    portrait: 'aspect-[3/4]',
    tall: 'aspect-[2/3]',
    wide: 'aspect-[21/9]',
  }

  const borderClasses: Record<string, string> = {
    'false': '',
    'none': '',
    'true': 'border border-gold-500/30',
    'subtle': 'border border-gold-500/20',
    'accent': 'border-2 border-gold-500/40',
  }

  const showPlaceholder = imageError || !src

  return (
    <div 
      className={`
        relative overflow-hidden rounded-lg bg-secondary
        ${aspectClasses[aspectRatio]}
        ${borderClasses[String(border)] || borderClasses['subtle']}
        ${className}
      `}
    >
      {/* Imagem real - usando img nativo para evitar erros do Next.js Image quando imagem não existe */}
      {imageSrc && !imageError && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageSrc}
          alt={alt}
          className={`
            absolute inset-0 w-full h-full object-cover transition-opacity duration-500
            ${imageLoaded ? 'opacity-100' : 'opacity-0'}
          `}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          loading="lazy"
        />
      )}

      {/* Placeholder animado - sempre visível até a imagem carregar */}
      {(showPlaceholder || !imageLoaded) && (
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary to-primary" />
          
          {/* Decorative circles */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-1/2 -left-1/2 w-full h-full rounded-full bg-accent/5 animate-pulse" />
            <div className="absolute -bottom-1/2 -right-1/2 w-full h-full rounded-full bg-accent/5 animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          {/* Icon */}
          {icons[icon] && (
            <div className="relative z-10 text-accent/40">
              {icons[icon]}
            </div>
          )}

          {/* Radial glow */}
          <div className="absolute inset-0 bg-gradient-radial from-accent/10 via-transparent to-transparent" />
        </div>
      )}

      {/* Overlay gradient */}
      {overlay && (
        <div 
          className={`absolute inset-0 pointer-events-none ${
            overlay === 'strong' 
              ? 'bg-gradient-to-t from-primary/90 via-primary/50 to-primary/30 backdrop-blur-[2px]' 
              : overlay === 'subtle'
              ? 'bg-gradient-to-t from-primary/40 via-transparent to-transparent'
              : 'bg-gradient-to-t from-primary/60 via-primary/20 to-transparent'
          }`} 
        />
      )}
    </div>
  )
}
