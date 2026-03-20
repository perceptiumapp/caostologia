'use client'

/**
 * HieroglyphBorder - Borda decorativa com hieróglifos egípcios
 * 
 * Design moderno e sofisticado inspirado em hieróglifos autênticos
 */

export default function HieroglyphBorder({ className = '' }: { className?: string }) {
  return <HieroglyphBorderSVG className={className} />
}

export function HieroglyphBorderSVG({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-full ${className}`}>
      {/* Fundo com gradiente suave */}
      <div className="bg-gradient-to-b from-primary/90 to-primary border-t border-gold-500/30">
        {/* Linha superior dourada decorativa */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />
        
        {/* Container dos hieróglifos */}
        <div className="py-3 sm:py-4">
          {/* Hieróglifos como texto Unicode - sutis e elegantes */}
          <div className="flex items-center justify-center gap-6 sm:gap-8 md:gap-12 text-gold-400 overflow-hidden">
            {/* Grupo de símbolos que se repete */}
            {[0, 1, 2].map((group) => (
              <div key={group} className="flex items-center gap-4 sm:gap-6 md:gap-8">
                <span className="text-lg sm:text-xl opacity-60">𓂀</span>
                <span className="text-sm sm:text-base opacity-40">☥</span>
                <span className="text-lg sm:text-xl opacity-50">𓃭</span>
                <span className="text-sm sm:text-base opacity-40">𓆣</span>
                <span className="text-lg sm:text-xl opacity-60">𓅓</span>
                <span className="text-sm sm:text-base opacity-40">☥</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Linha inferior sutil */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      </div>
    </div>
  )
}

/**
 * Versão com fundo mais claro (papiro)
 */
export function HieroglyphBorderLight({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      {/* Fundo papiro */}
      <div className="absolute inset-0 bg-gradient-to-b from-sand-200 via-sand-300 to-sand-200" />
      
      {/* Borda superior dourada */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />
      
      {/* Container dos hieróglifos */}
      <div className="relative py-2 sm:py-3">
        <svg 
          className="w-full h-10 sm:h-12 md:h-14"
          viewBox="0 0 1600 50"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="symbolGradientDark" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8B6914" />
              <stop offset="50%" stopColor="#6B5210" />
              <stop offset="100%" stopColor="#8B6914" />
            </linearGradient>
          </defs>

          <g fill="url(#symbolGradientDark)">
            {[0, 400, 800, 1200].map((offset) => (
              <g key={offset} transform={`translate(${offset}, 0)`}>
                {/* Pássaro */}
                <g transform="translate(15, 10)">
                  <path d="M8 25 L12 20 L10 15 L15 12 L18 8 L22 10 L25 8 L24 12 L28 15 L25 18 L28 22 L22 20 L18 25 L12 28 Z" />
                </g>

                {/* Taça */}
                <g transform="translate(55, 8)">
                  <path d="M10 5 L20 5 L18 15 L22 18 L22 20 L8 20 L8 18 L12 15 Z" />
                  <ellipse cx="15" cy="5" rx="6" ry="2" />
                  <rect x="12" y="20" width="6" height="3" />
                  <rect x="10" y="23" width="10" height="2" />
                </g>

                {/* Busto */}
                <g transform="translate(95, 6)">
                  <ellipse cx="12" cy="12" rx="6" ry="7" />
                  <path d="M6 8 L4 2 L20 2 L18 8" />
                  <rect x="8" y="18" width="8" height="10" />
                </g>

                {/* Olho */}
                <g transform="translate(135, 12)">
                  <ellipse cx="15" cy="12" rx="12" ry="6" />
                  <circle cx="15" cy="12" r="4" />
                </g>

                {/* Ankh */}
                <g transform="translate(180, 5)">
                  <ellipse cx="10" cy="10" rx="7" ry="8" />
                  <ellipse cx="10" cy="10" rx="3" ry="4" fill="#D4B896" />
                  <rect x="8" y="17" width="4" height="20" />
                  <rect x="2" y="24" width="16" height="3" />
                </g>

                {/* Gato */}
                <g transform="translate(215, 8)">
                  <ellipse cx="12" cy="22" rx="6" ry="8" />
                  <ellipse cx="12" cy="10" rx="5" ry="5" />
                  <path d="M7 5 L8 10 M17 5 L16 10" strokeWidth="2" stroke="url(#symbolGradientDark)" fill="none" />
                </g>

                {/* Vaso */}
                <g transform="translate(255, 6)">
                  <ellipse cx="12" cy="8" rx="4" ry="3" />
                  <path d="M8 10 L6 25 L18 25 L16 10 Z" />
                  <ellipse cx="12" cy="25" rx="6" ry="2" />
                </g>

                {/* Serpente */}
                <g transform="translate(290, 8)">
                  <path d="M10 30 Q5 25 8 18 Q10 12 15 10 Q20 8 22 12 Q24 16 20 18 L18 22 Q15 28 12 30" />
                </g>

                {/* Ísis */}
                <g transform="translate(325, 8)">
                  <ellipse cx="20" cy="20" rx="4" ry="8" />
                  <circle cx="20" cy="10" r="4" />
                  <path d="M16 15 L5 8 L3 12 L8 18 L16 20 Z" />
                  <path d="M24 15 L35 8 L37 12 L32 18 L24 20 Z" />
                </g>

                {/* Espiral */}
                <g transform="translate(375, 12)">
                  <path d="M0 15 L5 15 L5 5 L15 5 L15 15 L10 15 L10 10 L5 10" strokeWidth="2" stroke="url(#symbolGradientDark)" fill="none" />
                </g>
              </g>
            ))}
          </g>
        </svg>
      </div>
      
      {/* Borda inferior dourada */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />
    </div>
  )
}
