'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
  PageTransition,
  AnimatedContainer,
} from '@/components/animations'
import { ParticleField, FloatingOrb, NoiseOverlay } from '@/components/effects'
import { Diamond } from 'lucide-react'

/* ────────────────────────────────────────────────────────────
   DATA
   ──────────────────────────────────────────────────────────── */

const pilares = [
  {
    top: 'CAOS',
    bottom: 'ORIGEM',
    icon: true,
    text: 'O caos não é desordem. É o estado primordial de onde toda forma emerge. O espaço, o tempo, a formação do universo — antes do evento, há instabilidade. Antes da forma, há ruptura.',
  },
  {
    top: 'MÉTODO',
    bottom: 'DISCIPLINA',
    icon: false,
    text: 'Sem método, o caos consome. Com disciplina, o caos se transforma em ferramenta. A Caostologia ensina a leitura do caos — a mecânica por trás da dor, do colapso e do renascimento.',
  },
  {
    top: 'REORGANIZAÇÃO',
    bottom: 'CAMINHO',
    icon: true,
    text: 'Reorganizar o caos interno é traçar um caminho consciente. O que era alquimia tornou-se ciência. O que era magia tornou-se engenharia de percepção.',
  },
  {
    top: 'LUCIDEZ',
    bottom: 'PODER',
    icon: false,
    text: 'A primeira prisão é interna. A primeira libertação também. Quem domina o Caos da mente não é mais governado por fora.',
  },
]

const jornada = [
  {
    name: 'ESFERIUM',
    desc: 'O Portal do Início. Retorno à fonte. Treinamento por Esferas e a Árvore do Conhecimento. Práticas ritualísticas como reprogramação de vida.',
  },
  {
    name: 'CAMARA I',
    desc: 'Câmara dos Fundamentos. Princípios 1 a 3. Mente, disciplina, percepção, postura e organização do caos interno.',
  },
  {
    name: 'CAMARA II',
    desc: 'Câmara Magnus. Princípio 4 com método e exigência. 6 meses de formação intensiva.',
  },
  {
    name: 'CAMARA III',
    desc: 'Câmara Impissimus. O nível reservado. Não é explicada ao público. Só é apresentada aos que chegaram até ela.',
  },
  {
    name: 'AVANÇADO',
    desc: 'Os níveis superiores da ordem. Progressão contínua para os que sustentam o caminho.',
  },
]

/* ────────────────────────────────────────────────────────────
   COMPONENT
   ──────────────────────────────────────────────────────────── */

export default function Home() {
  return (
    <PageTransition enableGlow={false}>
      <NoiseOverlay opacity={0.025} />
      <div className="min-h-screen" style={{ background: 'transparent' }}>

        {/* ══════════════════════════════════════════════════════════
            SECTION 1 — HERO
            ══════════════════════════════════════════════════════════ */}
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src="/images/home/hero-background.jpg"
              alt=""
              fill
              className="object-cover opacity-30"
              priority
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 via-[#0B0B0D]/40 to-[#050505]" />
            <FloatingOrb className="w-[600px] h-[600px] bg-[#C6A15B]/[0.04] blur-[150px] top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2" delay={0} />
            {/* Teal atmospheric layer — identidade visual do vídeo */}
            <div className="absolute inset-0" style={{
              background: 'radial-gradient(ellipse 120% 80% at 50% 70%, rgba(13, 42, 53, 0.18) 0%, transparent 60%)',
            }} />
          </div>

          {/* Particle Field */}
          <div className="absolute inset-0">
            <ParticleField particleCount={50} speed={0.15} maxSize={1.5} showConnections={false} />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center px-5 max-w-5xl mx-auto flex flex-col items-center">
            {/* Golden Symbol */}
            <AnimatedContainer delay={0.2} direction="none">
              <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 mb-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo.png"
                  alt="Símbolo Caostologia"
                  className="w-full h-full object-contain drop-shadow-[0_0_40px_rgba(198,161,91,0.3)]"
                />
              </div>
            </AnimatedContainer>

            <AnimatedContainer delay={0.5} direction="up">
              <h1 className="font-display font-light text-[#F3EAD8] text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-wide mb-6 uppercase">
                Transforme Caos em Direção
              </h1>
            </AnimatedContainer>

            <AnimatedContainer delay={0.7} direction="up">
              <p className="text-base sm:text-lg text-[#A7A29A] max-w-2xl mx-auto mb-12 leading-relaxed font-light">
                Ordem filosófica e iniciática para transmutar desordem interna em lucidez e poder.
              </p>
            </AnimatedContainer>

            <AnimatedContainer delay={0.9} direction="up">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/a-ordem"
                  className="group relative px-10 py-4 bg-[#C6A15B] text-[#050505] text-xs font-sans font-bold tracking-[0.2em] uppercase overflow-hidden transition-all duration-500 hover:bg-[#D4B06A] hover:shadow-[0_0_40px_rgba(198,161,91,0.3)] rounded-lg"
                >
                  <span className="relative z-10">Conhecer a Ordem</span>
                </Link>
                <Link
                  href="/filiacao"
                  className="px-10 py-4 text-xs font-sans font-medium tracking-[0.2em] uppercase text-[#F3EAD8] border border-[#F3EAD8]/20 hover:border-[#C6A15B] hover:text-[#C6A15B] transition-all duration-500 rounded-lg backdrop-blur-xl"
                  style={{ background: 'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)' }}
                >
                  Iniciar Jornada
                </Link>
              </div>
            </AnimatedContainer>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            SECTION 2 — UMA FILOSOFIA PARA TEMPOS DE RUPTURA
            ══════════════════════════════════════════════════════════ */}
        <section className="py-24 sm:py-32 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, rgba(11,11,13,0.8) 0%, rgba(8,7,9,0.6) 50%, rgba(11,11,13,0.8) 100%)' }}>
          {/* Top golden line */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C6A15B]/40 to-transparent" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/20 to-transparent blur-sm" />

          {/* Teal atmospheric mist */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(13, 42, 53, 0.1) 0%, transparent 70%)',
          }} />

          <FloatingOrb className="w-[500px] h-[500px] bg-[#C6A15B]/[0.02] blur-[140px] top-1/3 right-0" delay={2} />

          <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
            {/* Header */}
            <AnimatedContainer delay={0} direction="up">
              <div className="text-center mb-16">
                <h2 className="font-display font-light text-[#F3EAD8] text-3xl sm:text-4xl md:text-5xl leading-tight uppercase tracking-wide">
                  Uma filosofia para tempos de ruptura
                </h2>
              </div>
            </AnimatedContainer>

            {/* 4 Pilares */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pilares.map((pilar, index) => (
                <AnimatedContainer key={pilar.top} delay={0.1 * index} direction="up">
                  <div className="glass-ios relative p-8 group h-full text-center">
                    {/* Top glow on hover */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/0 group-hover:via-[#C6A15B]/40 to-transparent transition-all duration-700" />
                    {/* Subtle inner radial glow */}
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(198, 161, 91, 0.08) 0%, transparent 60%)' }} />

                    {pilar.icon && (
                      <Diamond className="w-4 h-4 text-[#C6A15B]/60 mx-auto mb-3 drop-shadow-[0_0_6px_rgba(198,161,91,0.3)]" strokeWidth={1.5} />
                    )}

                    <h3 className="font-display text-xl sm:text-2xl text-[#C6A15B] font-light uppercase tracking-wider mb-1 relative z-10">
                      {pilar.top}
                    </h3>
                    <h4 className="font-display text-lg sm:text-xl text-[#F3EAD8] font-light uppercase tracking-wider mb-6 relative z-10">
                      {pilar.bottom}
                    </h4>

                    <div className="w-8 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/40 to-transparent mx-auto mb-6" />

                    <p className="text-sm text-[#A7A29A]/80 leading-relaxed relative z-10">
                      {pilar.text}
                    </p>
                  </div>
                </AnimatedContainer>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            SECTION 3 — A JORNADA
            ══════════════════════════════════════════════════════════ */}
        <section className="py-24 sm:py-32 relative overflow-hidden" style={{ background: 'transparent' }}>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/15 to-transparent" />

          <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
            {/* Header */}
            <AnimatedContainer delay={0} direction="up">
              <div className="text-center mb-16">
                <h2 className="font-display font-light text-[#F3EAD8] text-3xl sm:text-4xl md:text-5xl leading-tight uppercase tracking-wide mb-4">
                  A Jornada
                </h2>
                <p className="text-sm sm:text-base text-[#A7A29A] max-w-2xl mx-auto leading-relaxed">
                  A Caostologia é atravessada como um portal. Cada câmara é um nível de profundidade e exigência.
                </p>
              </div>
            </AnimatedContainer>

            {/* Journey with globe background */}
            <div className="relative">
              {/* Globe / Earth background image */}
              <div className="relative w-full h-[400px] sm:h-[500px] rounded-sm overflow-hidden">
                <Image
                  src="/images/home/grande-visao.jpg"
                  alt="Visão cósmica"
                  fill
                  className="object-cover opacity-60"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-[#050505]/80" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-transparent to-[#050505]" />

                {/* Timeline overlay */}
                <div className="absolute inset-0 flex items-end pb-12 sm:pb-16">
                  <div className="w-full px-4">
                    {/* Horizontal line */}
                    <div className="relative max-w-5xl mx-auto">
                      <div className="absolute top-4 left-0 right-0 h-px bg-[#C6A15B]/30" />

                      <div className="grid grid-cols-5 gap-2 sm:gap-4">
                        {jornada.map((item, index) => (
                          <AnimatedContainer key={item.name} delay={0.1 * index} direction="up">
                            <div className="text-center group">
                              {/* Dot on line */}
                              <div className="w-3 h-3 rounded-full bg-[#C6A15B] mx-auto mb-4 shadow-[0_0_12px_rgba(198,161,91,0.5)] group-hover:shadow-[0_0_20px_rgba(198,161,91,0.8)] transition-shadow duration-500" />

                              <h4 className="font-display text-xs sm:text-sm md:text-base text-[#C6A15B] font-light uppercase tracking-wider mb-2 group-hover:text-[#D4B06A] transition-colors duration-500">
                                {item.name}
                              </h4>
                              <p className="text-[10px] sm:text-xs text-[#A7A29A]/60 leading-relaxed hidden sm:block">
                                {item.desc}
                              </p>
                            </div>
                          </AnimatedContainer>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            SECTION 4 — QUOTE FINAL
            ══════════════════════════════════════════════════════════ */}
        <section className="py-24 sm:py-32 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, rgba(11,11,13,0.7) 0%, rgba(5,5,6,0.5) 50%, rgba(11,11,13,0.7) 100%)' }}>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/15 to-transparent" />

          {/* Teal atmospheric glow */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(13, 42, 53, 0.12) 0%, transparent 60%)',
          }} />

          <FloatingOrb className="w-[600px] h-[600px] bg-[#C6A15B]/[0.03] blur-[160px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" delay={0} />

          <div className="w-full max-w-[900px] mx-auto px-5 sm:px-6 relative z-10 text-center">
            <AnimatedContainer delay={0.2} direction="up">
              <blockquote className="mb-12">
                <p className="font-display font-light text-[#F3EAD8] text-2xl sm:text-3xl md:text-4xl leading-relaxed italic">
                  &ldquo;Quem não organiza o próprio caos acaba
                  <br />
                  <span className="text-[#C6A15B]">sendo reorganizado por forças extremas.&rdquo;</span>
                </p>
              </blockquote>
            </AnimatedContainer>

            <AnimatedContainer delay={0.4} direction="up">
              <Link
                href="/filiacao"
                className="group relative inline-flex items-center gap-3 px-12 py-5 border border-[#C6A15B]/60 text-[#C6A15B] text-xs font-sans font-medium tracking-[0.2em] uppercase overflow-hidden transition-all duration-500 hover:shadow-[0_0_60px_rgba(198,161,91,0.15)] backdrop-blur-xl rounded-lg hover:border-[#C6A15B]"
                style={{ background: 'linear-gradient(145deg, rgba(198,161,91,0.08) 0%, rgba(198,161,91,0.02) 100%)' }}
              >
                <span className="relative z-10">Iniciar Jornada</span>
                <div className="absolute inset-0 bg-[#C6A15B]/0 group-hover:bg-[#C6A15B]/10 transition-all duration-500 rounded-lg" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/20 to-transparent" />
              </Link>
            </AnimatedContainer>
          </div>
        </section>

      </div>
    </PageTransition>
  )
}
