'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from '@/components/Logo'

const navItems = [
  { href: '/', label: 'Início' },
  { href: '/a-ordem', label: 'A Ordem' },
  { href: '/o-fundador', label: 'O Fundador' },
  { href: '/laboratorios', label: 'Laboratórios' },
  { href: '/symphony', label: 'Symphony' },
  { href: '/filiacao', label: 'Iniciação' },
  { href: '/contato', label: 'Contato' },
]

export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const toggleMenu = () => setMobileMenuOpen(prev => !prev)
  const closeMenu = () => setMobileMenuOpen(false)

  const isAdminPage = pathname?.startsWith('/admin')
  const isLandingPage = pathname?.startsWith('/landing')
  if (isAdminPage || isLandingPage) return null

  return (
    <>
      <header
        className={`
          w-full fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${scrolled
            ? 'bg-[#050505]/95 backdrop-blur-md border-b border-[#C6A15B]/8'
            : 'bg-transparent'
          }
        `}
      >
        <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Logo showText={true} size="md" variant="default" />

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href ||
                  (item.href !== '/' && pathname?.startsWith(item.href))

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`
                      text-xs font-sans font-medium px-4 py-2 transition-all duration-300 relative
                      tracking-[0.1em] uppercase
                      ${isActive
                        ? 'text-[#C6A15B]'
                        : 'text-[#A7A29A] hover:text-[#E6D3A4]'
                      }
                    `}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-4 right-4 h-px bg-[#C6A15B]/40" />
                    )}
                  </Link>
                )
              })}
            </nav>

            {/* CTA Desktop */}
            <div className="hidden lg:block">
              <Link
                href="/filiacao"
                className="text-xs font-sans font-medium px-5 py-2 border border-[#C6A15B]/30 text-[#C6A15B] tracking-[0.12em] uppercase hover:bg-[#C6A15B]/8 hover:border-[#C6A15B]/50 transition-all duration-300"
              >
                Iniciar Jornada
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="lg:hidden w-10 h-10 flex items-center justify-center relative z-[60]"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
              onClick={toggleMenu}
            >
              <div className="relative w-5 h-4">
                <span
                  className={`absolute left-0 w-5 h-px bg-[#C6A15B] transition-all duration-300 ${
                    mobileMenuOpen ? 'top-2 rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute left-0 top-2 w-5 h-px bg-[#C6A15B] transition-all duration-300 ${
                    mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`absolute left-0 w-5 h-px bg-[#C6A15B] transition-all duration-300 ${
                    mobileMenuOpen ? 'top-2 -rotate-45' : 'top-4'
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu Panel */}
      <nav
        className={`
          fixed top-16 sm:top-20 left-0 right-0 bottom-0 z-[55] lg:hidden
          transform transition-transform duration-300 ease-out overflow-y-auto
          ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
        style={{ backgroundColor: '#050505' }}
        aria-label="Menu mobile"
        aria-hidden={!mobileMenuOpen}
      >
        <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 py-8 space-y-1">
          {navItems.map((item, index) => {
            const isActive = pathname === item.href ||
              (item.href !== '/' && pathname?.startsWith(item.href))

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`
                  flex items-center text-sm font-sans font-medium py-4 px-4
                  tracking-[0.1em] uppercase transition-all duration-300
                  ${isActive
                    ? 'text-[#C6A15B] border-l border-[#C6A15B]/40'
                    : 'text-[#A7A29A] hover:text-[#E6D3A4] border-l border-transparent'
                  }
                `}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item.label}
              </Link>
            )
          })}

          {/* Divider */}
          <div className="my-6 mx-4 border-t border-[#C6A15B]/10" />

          {/* CTA Mobile */}
          <div className="px-4 pt-4">
            <Link
              href="/filiacao"
              onClick={closeMenu}
              className="block text-center text-xs font-sans font-medium px-6 py-3 border border-[#C6A15B]/30 text-[#C6A15B] tracking-[0.12em] uppercase hover:bg-[#C6A15B]/8 transition-all duration-300"
            >
              Iniciar Jornada
            </Link>
          </div>
        </div>
      </nav>
    </>
  )
}
