'use client'

/**
 * CAOSTOLOGIA — Elementos decorativos
 * Versão minimalista e estrutural
 */

export function HieroglyphBackground({ opacity = 3 }: { opacity?: number }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      style={{ opacity: opacity / 100 }}
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(rgba(198,161,91,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(198,161,91,0.2) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />
    </div>
  )
}

export function DecorativeCorners({ size = 30 }: { size?: number }) {
  return (
    <>
      <div className="absolute top-0 left-0" style={{ width: size, height: size }}>
        <div className="absolute top-0 left-0 w-full h-full border-l border-t" style={{ borderColor: 'rgba(198,161,91,0.15)' }} />
      </div>
      <div className="absolute top-0 right-0" style={{ width: size, height: size }}>
        <div className="absolute top-0 right-0 w-full h-full border-r border-t" style={{ borderColor: 'rgba(198,161,91,0.15)' }} />
      </div>
      <div className="absolute bottom-0 left-0" style={{ width: size, height: size }}>
        <div className="absolute bottom-0 left-0 w-full h-full border-l border-b" style={{ borderColor: 'rgba(198,161,91,0.15)' }} />
      </div>
      <div className="absolute bottom-0 right-0" style={{ width: size, height: size }}>
        <div className="absolute bottom-0 right-0 w-full h-full border-r border-b" style={{ borderColor: 'rgba(198,161,91,0.15)' }} />
      </div>
    </>
  )
}

export function OrnateDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-6 ${className}`}>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C6A15B]/20 to-transparent" />
      <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]/30" />
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C6A15B]/20 to-transparent" />
    </div>
  )
}

export function SimpleDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/30 to-transparent" />
    </div>
  )
}

export function EgyptianBadge({
  children,
  variant = 'gold',
}: {
  children: React.ReactNode
  variant?: 'gold' | 'cyan' | 'mixed'
}) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#C6A15B]/20 text-[#C6A15B]">
      <span className="text-xs font-sans font-medium tracking-[0.15em] uppercase">{children}</span>
    </div>
  )
}

export function PyramidSection({
  children,
  className = '',
  showCorners = false,
  showHieroglyphs = false,
}: {
  children: React.ReactNode
  className?: string
  showCorners?: boolean
  showHieroglyphs?: boolean
}) {
  return (
    <section className={`relative overflow-hidden ${className}`} style={{ backgroundColor: '#050505' }}>
      {showHieroglyphs && <HieroglyphBackground opacity={2} />}
      {showCorners && <DecorativeCorners size={30} />}
      <div className="relative z-10">
        {children}
      </div>
    </section>
  )
}

export function EgyptianCard({
  children,
  className = '',
  hover = true,
}: {
  children: React.ReactNode
  className?: string
  hover?: boolean
}) {
  return (
    <div className={`
      p-6 relative border border-[#C6A15B]/8
      ${hover ? 'hover:border-[#C6A15B]/20 transition-all duration-500' : ''}
      ${className}
    `}
    style={{ backgroundColor: '#141416' }}
    >
      {children}
    </div>
  )
}
