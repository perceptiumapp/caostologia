'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'Início' },
  { href: '/a-ordem', label: 'A Ordem' },
  { href: '/o-fundador', label: 'O Fundador' },
  { href: '/filiacao', label: 'Iniciação' },
  { href: '/contato', label: 'Contato' },
]

const institutionalLinks = [
  { href: '/laboratorios', label: 'Laboratórios' },
  { href: '/symphony', label: 'Symphony' },
  { href: '/politica-de-privacidade', label: 'Privacidade' },
]

export default function Footer() {
  const pathname = usePathname()
  const currentYear = new Date().getFullYear()

  if (pathname?.startsWith('/admin') || pathname?.startsWith('/landing')) return null

  return (
    <footer className="w-full mt-auto" style={{ backgroundColor: '#0B0B0D' }}>
      {/* Top border line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C6A15B]/20 to-transparent" />

      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            {/* Logo mark + name */}
            <div className="flex items-center gap-3">
              <svg width="24" height="24" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" stroke="#C6A15B" strokeWidth="0.75" opacity="0.5" />
                <line x1="20" y1="6" x2="20" y2="34" stroke="#C6A15B" strokeWidth="0.5" opacity="0.3" />
                <line x1="6" y1="20" x2="34" y2="20" stroke="#C6A15B" strokeWidth="0.5" opacity="0.3" />
                <circle cx="20" cy="20" r="2" fill="#C6A15B" opacity="0.6" />
              </svg>
              <span className="text-sm font-sans font-medium tracking-[0.25em] text-[#C6A15B]/80">
                CAOSTOLOGIA
              </span>
            </div>

            <p className="text-sm leading-relaxed max-w-sm" style={{ color: '#A7A29A' }}>
              Ordem filosófica e iniciática contemporânea dedicada à leitura, estruturação e transmutação do caos interno em lucidez, método e soberania.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-5">
            <h4 className="text-xs font-sans font-medium tracking-[0.15em] uppercase text-[#C6A15B]/60">
              Navegação
            </h4>
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm transition-colors duration-300 hover:text-[#C6A15B]"
                  style={{ color: '#A7A29A' }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Institutional */}
          <div className="md:col-span-4 space-y-5">
            <h4 className="text-xs font-sans font-medium tracking-[0.15em] uppercase text-[#C6A15B]/60">
              Institucional
            </h4>
            <nav className="flex flex-col gap-3">
              {institutionalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm transition-colors duration-300 hover:text-[#C6A15B]"
                  style={{ color: '#A7A29A' }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/10 to-transparent" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="text-xs" style={{ color: 'rgba(167, 162, 154, 0.5)' }}>
            &copy; {currentYear} CAOSTOLOGIA. Todos os direitos reservados.
          </p>
          <p className="text-xs" style={{ color: 'rgba(167, 162, 154, 0.3)' }}>
            Desenvolvido por <span style={{ color: 'rgba(198, 161, 91, 0.4)' }}>Pablo de Rezende</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
