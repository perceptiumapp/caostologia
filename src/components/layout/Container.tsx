import { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
  className?: string
  size?: 'default' | 'narrow' | 'wide' | 'full'
}

/**
 * Container padrão para manter margens alinhadas com Header/Footer
 * 
 * IMPORTANTE: Usa as mesmas margens do Header para alinhamento perfeito
 * Padding: px-4 sm:px-6 lg:px-8 (16px mobile, 24px tablet, 32px desktop)
 * Max-width: 1280px (consistente com o header)
 * 
 * Size options:
 * - default: max-w-[1280px] - alinhado com header
 * - narrow: max-w-4xl (896px) - para conteúdo focado
 * - wide: max-w-[1400px] - para layouts amplos
 * - full: sem max-width
 */
export default function Container({ 
  children, 
  className = '',
  size = 'default'
}: ContainerProps) {
  const maxWidthClasses = {
    default: 'max-w-[1280px]',
    narrow: 'max-w-4xl',
    wide: 'max-w-[1400px]',
    full: 'max-w-none',
  }

  return (
    <div className={`w-full mx-auto px-4 sm:px-6 lg:px-8 ${maxWidthClasses[size]} ${className}`}>
      {children}
    </div>
  )
}
