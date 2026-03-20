'use client'

import Link from 'next/link'
import { FloatingOrb, SacredGeometry, NoiseOverlay } from '@/components/effects'
import { AnimatedContainer } from '@/components/animations'

interface MaintenancePageProps {
  titulo?: string
  mensagem?: string
}

export default function MaintenancePage({
  titulo = 'Página em Desenvolvimento',
  mensagem = 'Estamos trabalhando para trazer conteúdo exclusivo. Em breve, novidades!'
}: MaintenancePageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ backgroundColor: '#050505' }}>
      <NoiseOverlay opacity={0.02} />

      {/* Background effects */}
      <FloatingOrb className="w-[500px] h-[500px] bg-[#C6A15B]/[0.03] blur-[150px] top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2" delay={0} />
      <FloatingOrb className="w-[300px] h-[300px] bg-[#8A6A2F]/[0.03] blur-[100px] bottom-1/4 right-1/4" delay={4} />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10">
        <SacredGeometry size={500} />
      </div>

      <div className="w-full max-w-[600px] mx-auto px-5 relative z-10">
        <div className="text-center">
          <AnimatedContainer delay={0.2} direction="up">
            {/* Gold divider */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C6A15B]/30" />
              <div className="w-2 h-2 rounded-full bg-[#C6A15B]/30" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C6A15B]/30" />
            </div>
          </AnimatedContainer>

          {/* Card */}
          <AnimatedContainer delay={0.4} direction="up">
            <div className="border border-[#C6A15B]/10 p-12 relative" style={{ backgroundColor: '#141416' }}>
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/20 to-transparent" />

              <h1 className="text-2xl md:text-3xl font-display font-light text-[#C6A15B] mb-4">
                {titulo}
              </h1>

              <p className="text-[#A7A29A] text-base mb-8 leading-relaxed">
                {mensagem}
              </p>

              {/* Status */}
              <div className="inline-flex items-center gap-3 px-5 py-2 bg-[#C6A15B]/5 border border-[#C6A15B]/15 mb-10">
                <div className="relative">
                  <div className="w-2 h-2 bg-[#C6A15B] rounded-full animate-pulse" />
                  <div className="absolute inset-0 w-2 h-2 bg-[#C6A15B] rounded-full animate-ping opacity-75" />
                </div>
                <span className="text-[#C6A15B] text-xs font-sans font-medium tracking-[0.15em] uppercase">
                  Em breve
                </span>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-[#C6A15B]/15 to-transparent mb-8" />

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/"
                  className="group relative px-8 py-3 border border-[#C6A15B] text-[#C6A15B] text-xs font-sans font-medium tracking-[0.15em] uppercase overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(198,161,91,0.12)]"
                >
                  <span className="relative z-10">Página Inicial</span>
                  <div className="absolute inset-0 bg-[#C6A15B]/0 group-hover:bg-[#C6A15B]/10 transition-all duration-500" />
                </Link>

                <Link
                  href="/contato"
                  className="px-8 py-3 text-xs font-sans font-medium tracking-[0.15em] uppercase text-[#A7A29A] border border-[#A7A29A]/15 hover:text-[#E6D3A4] hover:border-[#C6A15B]/30 transition-all duration-500"
                >
                  Entre em Contato
                </Link>
              </div>
            </div>
          </AnimatedContainer>

          {/* Footer quote */}
          <AnimatedContainer delay={0.6} direction="up">
            <div className="mt-8">
              <p className="text-sm text-[#A7A29A]/40 italic">
                &ldquo;O verdadeiro conhecimento aguarda o momento certo para ser <span className="text-[#C6A15B]/50">revelado</span>.&rdquo;
              </p>
            </div>
          </AnimatedContainer>
        </div>
      </div>
    </div>
  )
}
