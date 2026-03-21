'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { ParticleField } from '@/components/effects'
import { useLandingImages } from '@/hooks/useLandingImages'

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
} as const

const badges = ['sem fantasia', 'com método', 'progressão real']

const floatingShapes = [
  { top: '12%', left: '8%', size: 18, delay: 0, rotation: 45, type: 'diamond' },
  { top: '25%', right: '12%', size: 14, delay: 1.5, rotation: 0, type: 'triangle' },
  { top: '65%', left: '5%', size: 20, delay: 3, rotation: 30, type: 'triangle' },
  { top: '78%', right: '8%', size: 16, delay: 2, rotation: 60, type: 'diamond' },
  { top: '45%', right: '4%', size: 12, delay: 4, rotation: 15, type: 'triangle' },
]

export default function HeroSection() {
  const { images } = useLandingImages()
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Custom keyframe animations */}
      <style jsx>{`
        @keyframes ring-rotate-cw {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes ring-rotate-ccw {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(-360deg); }
        }
        @keyframes ring-rotate-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.15; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.35; transform: translate(-50%, -50%) scale(1.15); }
        }
        @keyframes scanline {
          0% { top: -2px; }
          100% { top: 100%; }
        }
        @keyframes glitch-flicker {
          0%, 92%, 100% { opacity: 1; transform: translate(0, 0); text-shadow: none; }
          93% { opacity: 0.8; transform: translate(-2px, 1px); text-shadow: 2px 0 #C6A15B, -2px 0 rgba(198,161,91,0.3); }
          94% { opacity: 1; transform: translate(1px, -1px); text-shadow: -1px 0 #C6A15B; }
          95% { opacity: 0.9; transform: translate(0, 0); }
        }
        @keyframes float-shape {
          0%, 100% { transform: rotate(var(--rot)) translateY(0px); opacity: 0.06; }
          50% { transform: rotate(calc(var(--rot) + 180deg)) translateY(-20px); opacity: 0.12; }
        }
        @keyframes typing-cursor {
          0%, 100% { border-color: rgba(198,161,91,0.6); }
          50% { border-color: transparent; }
        }
      `}</style>

      {/* Cinematic background image */}
      <div className="absolute inset-0">
        <img
          src={images['landing-hero']}
          alt="Dark cosmic nebula background"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.15 }}
        />
        {/* Dark gradient overlay on top of image */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,5,5,0.7) 0%, rgba(5,5,5,0.4) 40%, rgba(5,5,5,0.7) 100%)',
          }}
        />
      </div>

      {/* Background base */}
      <div className="absolute inset-0 bg-[#050505]" style={{ mixBlendMode: 'multiply' }}>
        <ParticleField
          particleCount={60}
          color="198, 161, 91"
          maxSize={2}
          speed={0.2}
          connectDistance={100}
          showConnections={true}
        />
        {/* Radial gold + teal atmospheric vignettes */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 30%, rgba(198, 161, 91, 0.04) 0%, transparent 60%)',
          }}
        />
        {/* Teal abyss atmosphere from video identity */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 120% 80% at 50% 60%, rgba(13, 42, 53, 0.15) 0%, transparent 60%)',
          }}
        />
        {/* Subtle smoke/mist effect at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[40%] pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(13, 42, 53, 0.08) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* Animated scan line */}
      <div
        className="absolute left-0 right-0 h-[1px] pointer-events-none z-20"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(198,161,91,0.12) 20%, rgba(198,161,91,0.2) 50%, rgba(198,161,91,0.12) 80%, transparent 100%)',
          animation: 'scanline 8s linear infinite',
          boxShadow: '0 0 8px rgba(198,161,91,0.08)',
        }}
      />

      {/* Floating geometric shapes */}
      {floatingShapes.map((shape, i) => (
        <div
          key={i}
          className="absolute pointer-events-none z-[5]"
          style={{
            top: shape.top,
            left: shape.left,
            right: (shape as Record<string, unknown>).right as string | undefined,
            ['--rot' as string]: `${shape.rotation}deg`,
            animation: `float-shape ${12 + i * 2}s ease-in-out ${shape.delay}s infinite`,
          } as React.CSSProperties}
        >
          <svg
            width={shape.size}
            height={shape.size}
            viewBox="0 0 24 24"
            fill="none"
            style={{ opacity: 0.08 }}
          >
            {shape.type === 'diamond' ? (
              <polygon
                points="12,2 22,12 12,22 2,12"
                stroke="#C6A15B"
                strokeWidth="1"
                fill="rgba(198,161,91,0.05)"
              />
            ) : (
              <polygon
                points="12,3 22,21 2,21"
                stroke="#C6A15B"
                strokeWidth="1"
                fill="rgba(198,161,91,0.05)"
              />
            )}
          </svg>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 w-full max-w-[900px] mx-auto px-5 sm:px-6 py-20 text-center">
        {/* Symbol with concentric rings and pulsing glow */}
        <motion.div
          className="mb-10 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="relative" style={{ width: 140, height: 140 }}>
            {/* Pulsing glow behind symbol */}
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: 120,
                height: 120,
                top: '50%',
                left: '50%',
                background: 'radial-gradient(circle, rgba(198,161,91,0.25) 0%, transparent 70%)',
                animation: 'pulse-glow 4s ease-in-out infinite',
                filter: 'blur(20px)',
              }}
            />

            {/* Ring 1 - outer, slow clockwise */}
            <svg
              className="absolute"
              width="140"
              height="140"
              viewBox="0 0 140 140"
              fill="none"
              style={{
                top: '50%',
                left: '50%',
                animation: 'ring-rotate-cw 25s linear infinite',
              }}
            >
              <circle cx="70" cy="70" r="66" stroke="#C6A15B" strokeWidth="0.5" opacity="0.2" strokeDasharray="8 12" />
            </svg>

            {/* Ring 2 - middle, counter-clockwise */}
            <svg
              className="absolute"
              width="110"
              height="110"
              viewBox="0 0 110 110"
              fill="none"
              style={{
                top: '50%',
                left: '50%',
                animation: 'ring-rotate-ccw 18s linear infinite',
              }}
            >
              <circle cx="55" cy="55" r="52" stroke="#C6A15B" strokeWidth="0.6" opacity="0.3" strokeDasharray="4 8" />
            </svg>

            {/* Ring 3 - inner, fast clockwise */}
            <svg
              className="absolute"
              width="86"
              height="86"
              viewBox="0 0 86 86"
              fill="none"
              style={{
                top: '50%',
                left: '50%',
                animation: 'ring-rotate-slow 35s linear infinite',
              }}
            >
              <circle cx="43" cy="43" r="40" stroke="#C6A15B" strokeWidth="0.4" opacity="0.4" strokeDasharray="2 6" />
            </svg>

            {/* Central symbol */}
            <svg
              className="absolute"
              width="56"
              height="56"
              viewBox="0 0 56 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              style={{
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            >
              <circle cx="28" cy="28" r="26" stroke="#C6A15B" strokeWidth="0.75" opacity="0.5" />
              <circle cx="28" cy="28" r="16" stroke="#C6A15B" strokeWidth="0.5" opacity="0.3" />
              <line x1="28" y1="4" x2="28" y2="52" stroke="#C6A15B" strokeWidth="0.5" opacity="0.25" />
              <line x1="4" y1="28" x2="52" y2="28" stroke="#C6A15B" strokeWidth="0.5" opacity="0.25" />
              <circle cx="28" cy="28" r="2.5" fill="#C6A15B" opacity="0.7" />
            </svg>
          </div>
        </motion.div>

        {/* Headline with glitch on "caos" */}
        <motion.h1
          className="font-display font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight mb-6"
          style={{ color: '#F3EAD8' }}
          custom={1}
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          Organize o{' '}
          <span
            style={{
              display: 'inline-block',
              animation: 'glitch-flicker 6s ease-in-out infinite',
              position: 'relative',
            }}
          >
            caos
          </span>{' '}
          dentro de si{' '}
          <span className="text-gradient">
            — antes que ele continue organizando sua vida por fora.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="font-body text-base sm:text-lg leading-relaxed max-w-[680px] mx-auto mb-10"
          style={{ color: 'rgba(243, 234, 216, 0.65)' }}
          custom={2}
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          A Caostologia é uma ordem iniciática para quem percebeu que o verdadeiro problema não é o
          caos — é viver dentro dele sem método. A entrada começa por uma entrevista e, se aprovado,
          você atravessa o portal do Esferium.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6"
          custom={3}
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <a
            href="#entrevista"
            onClick={(e) => handleSmoothScroll(e, 'entrevista')}
            className="btn-primary px-8 py-3.5 text-sm tracking-[0.12em] uppercase font-sans w-full sm:w-auto text-center"
          >
            Quero Iniciar Minha Entrevista
          </a>
          <a
            href="#metodo"
            onClick={(e) => handleSmoothScroll(e, 'metodo')}
            className="btn-secondary px-8 py-3.5 text-sm tracking-[0.12em] uppercase font-sans w-full sm:w-auto text-center"
          >
            Entender o Método
          </a>
        </motion.div>

        {/* Micro text */}
        <motion.p
          className="font-sans text-xs tracking-wide mb-10"
          style={{ color: 'rgba(243, 234, 216, 0.35)' }}
          custom={4}
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          Entrada por análise de compatibilidade. Nem todos avançam.
        </motion.p>

        {/* Badges */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3"
          custom={5}
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          {badges.map((badge) => (
            <span key={badge} className="badge text-[0.625rem] sm:text-[0.6875rem]">
              {badge}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#identificacao"
        onClick={(e) => handleSmoothScroll(e, 'identificacao')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        aria-label="Rolar para baixo"
      >
        <span
          className="text-[0.625rem] font-sans uppercase tracking-[0.2em]"
          style={{ color: 'rgba(198, 161, 91, 0.4)' }}
        >
          Explorar
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} strokeWidth={1} style={{ color: 'rgba(198, 161, 91, 0.4)' }} />
        </motion.div>
      </motion.a>
    </section>
  )
}
