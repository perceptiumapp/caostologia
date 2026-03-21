'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Lock } from 'lucide-react'
import { useLandingImages } from '@/hooks/useLandingImages'

const steps = [
  {
    number: '01',
    name: 'ENTREVISTA',
    desc: 'Avaliação de maturidade, compromisso, integridade e prontidão.',
    active: true,
    locked: false,
  },
  {
    number: '02',
    name: 'ESFERIUM',
    desc: 'Base, reorganização, práticas e relatório final.',
    active: false,
    locked: false,
  },
  {
    number: '03',
    name: 'CÂMARA DOS FUNDAMENTOS',
    desc: 'Nascimento do membro. Princípios 1 a 3. Escola de Mistério e Academia da Mente.',
    active: false,
    locked: false,
  },
  {
    number: '04',
    name: 'CÂMARA MAGNUS',
    desc: 'Ascensão. Formação de 6 meses. Domínio interno e transformação verificável.',
    active: false,
    locked: false,
  },
  {
    number: '05',
    name: 'CÂMARA IMPISSIMUS',
    desc: 'Nível reservado, não exposto ao público.',
    active: false,
    locked: true,
  },
]

/* Step icon SVGs */
function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#C6A15B" strokeWidth="1.5">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
      <line x1="12" y1="5" x2="12" y2="19" opacity="0.3" className="scan-line" />
    </svg>
  )
}

function OrbIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#C6A15B" strokeWidth="1.2">
      <circle cx="12" cy="12" r="8" />
      <ellipse cx="12" cy="12" rx="8" ry="4" className="orb-rotate" />
      <ellipse cx="12" cy="12" rx="4" ry="8" opacity="0.4" />
    </svg>
  )
}

function FoundationIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#C6A15B" strokeWidth="1.2">
      <rect x="4" y="6" width="16" height="14" rx="1" />
      <line x1="4" y1="10" x2="20" y2="10" />
      <line x1="8" y1="6" x2="8" y2="4" />
      <line x1="16" y1="6" x2="16" y2="4" />
      <line x1="8" y1="4" x2="16" y2="4" />
    </svg>
  )
}

function CrownIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#C6A15B" strokeWidth="1.2">
      <path d="M3 18L5 8l4 4 3-6 3 6 4-4 2 10z" />
      <circle cx="12" cy="5" r="1.5" fill="#C6A15B" opacity="0.5" className="star-pulse" />
    </svg>
  )
}

function VaultIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="rgba(198,161,91,0.4)" strokeWidth="1.2">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <circle cx="12" cy="13" r="3" />
      <line x1="12" y1="10" x2="12" y2="13" />
      <rect x="10" y="11" width="4" height="4" rx="0.5" fill="none" />
    </svg>
  )
}

const stepIcons = [EyeIcon, OrbIcon, FoundationIcon, CrownIcon, VaultIcon]

export default function JourneySection() {
  const { images } = useLandingImages()
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section
      id="jornada"
      ref={sectionRef}
      className="py-24 sm:py-32 relative overflow-hidden"
      style={{ background: 'transparent' }}
    >
      <style jsx>{`
        @keyframes scanLine {
          0% { transform: translateY(-7px); opacity: 0; }
          50% { opacity: 0.6; }
          100% { transform: translateY(7px); opacity: 0; }
        }
        @keyframes orbRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes starPulse {
          0%, 100% { opacity: 0.5; r: 1.5; }
          50% { opacity: 1; r: 2; }
        }
        @keyframes particleTravel {
          0% { offset-distance: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { offset-distance: 100%; opacity: 0; }
        }
        @keyframes radialGlow {
          0%, 100% { box-shadow: 0 0 20px rgba(198,161,91,0.3), 0 0 60px rgba(198,161,91,0.1); }
          50% { box-shadow: 0 0 40px rgba(198,161,91,0.5), 0 0 100px rgba(198,161,91,0.2); }
        }
        @keyframes scanlines {
          0% { background-position: 0 0; }
          100% { background-position: 0 4px; }
        }
        @keyframes shimmerVault {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes particleDotH {
          0% { left: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
        @keyframes particleDotV {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .scan-line {
          animation: scanLine 2s ease-in-out infinite;
        }
        .orb-rotate {
          transform-origin: center;
          animation: orbRotate 6s linear infinite;
        }
        .star-pulse {
          animation: starPulse 2s ease-in-out infinite;
        }
        .active-glow {
          animation: radialGlow 3s ease-in-out infinite;
        }
        .scanline-overlay {
          background: repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 2px,
            rgba(198, 161, 91, 0.05) 2px,
            rgba(198, 161, 91, 0.05) 4px
          );
          animation: scanlines 0.5s linear infinite;
        }
        .vault-shimmer {
          animation: shimmerVault 3s ease-in-out infinite;
        }
        .journey-glass-card {
          background: linear-gradient(160deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.015) 40%, rgba(198,161,91,0.02) 100%);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 20px;
          box-shadow: 0 8px 40px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.05);
          transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .journey-glass-card:hover {
          background: linear-gradient(160deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 40%, rgba(198,161,91,0.04) 100%);
          border-color: rgba(198, 161, 91, 0.15);
          transform: translateY(-3px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.6), 0 4px 12px rgba(0,0,0,0.3), 0 0 50px rgba(198,161,91,0.06), inset 0 1px 0 rgba(255,255,255,0.07);
        }
        .particle-h {
          animation: particleDotH 4s linear infinite;
        }
        .particle-h:nth-child(2) { animation-delay: 1.3s; }
        .particle-h:nth-child(3) { animation-delay: 2.6s; }
        .particle-v {
          animation: particleDotV 4s linear infinite;
        }
        .particle-v:nth-child(2) { animation-delay: 1.3s; }
        .particle-v:nth-child(3) { animation-delay: 2.6s; }
      `}</style>

      {/* Background cosmic image */}
      <div className="absolute inset-0 z-0">
        <img
          src={images['landing-jornada']}
          alt="Starry night sky"
          loading="lazy"
          className="w-full h-full object-cover"
          style={{ opacity: 0.08 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, #050505 0%, transparent 15%, transparent 85%, #050505 100%)',
          }}
        />
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/15 to-transparent z-10" />

      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-16 sm:mb-20"
        >
          <h2 className="font-display font-light text-chaos-50 text-3xl sm:text-4xl md:text-5xl leading-tight uppercase tracking-wide mb-4">
            A JORNADA INICIÁTICA
          </h2>
          <p className="text-sm sm:text-base text-chaos-500 max-w-2xl mx-auto leading-relaxed">
            Existe profundidade e continuidade após a entrada.
          </p>
        </motion.div>

        {/* Desktop Timeline (horizontal) */}
        <div className="hidden lg:block relative">
          {/* Connecting line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute top-[32px] left-[10%] right-[10%] h-px bg-gradient-to-r from-gold-400/50 via-gold-400/30 to-gold-400/10 origin-left"
          />

          {/* Traveling particles on horizontal line */}
          <div className="absolute top-[30px] left-[10%] right-[10%] h-[5px] overflow-hidden pointer-events-none">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="particle-h absolute w-[5px] h-[5px] rounded-full"
                style={{
                  background: 'radial-gradient(circle, #C6A15B, transparent)',
                  boxShadow: '0 0 6px rgba(198,161,91,0.8)',
                  top: '0px',
                }}
              />
            ))}
          </div>

          <div className="grid grid-cols-5 gap-4">
            {steps.map((step, index) => {
              const opacity = step.locked ? 0.4 : step.active ? 1 : 1 - index * 0.12
              const IconComponent = stepIcons[index]
              return (
                <motion.div
                  key={step.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.3 + index * 0.12,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="text-center relative h-full"
                  style={{ opacity: isInView ? opacity : 0 }}
                >
                  {/* Glassmorphism card */}
                  <div className={`journey-glass-card p-4 pt-12 relative overflow-hidden h-full flex flex-col ${step.locked ? 'scanline-overlay' : ''}`}>
                    {/* Animated step icon */}
                    <div className="relative mx-auto mb-4" style={{ marginTop: '-32px' }}>
                      {step.active ? (
                        <div className="relative">
                          <div
                            className="active-glow w-14 h-14 rounded-full mx-auto flex items-center justify-center"
                            style={{
                              background: 'radial-gradient(circle, rgba(198,161,91,0.2), transparent)',
                              border: '1px solid rgba(198,161,91,0.4)',
                            }}
                          >
                            <IconComponent />
                          </div>
                          {/* Radial glow emanating outward */}
                          <div
                            className="absolute inset-0 -m-4 rounded-full pointer-events-none"
                            style={{
                              background: 'radial-gradient(circle, rgba(198,161,91,0.15), transparent 70%)',
                            }}
                          />
                        </div>
                      ) : step.locked ? (
                        <div className="relative w-14 h-14 rounded-full mx-auto flex items-center justify-center border border-chaos-500/20 overflow-hidden">
                          <IconComponent />
                          {/* Vault shimmer */}
                          <div
                            className="vault-shimmer absolute inset-0"
                            style={{
                              background: 'linear-gradient(90deg, transparent, rgba(198,161,91,0.1), transparent)',
                            }}
                          />
                        </div>
                      ) : (
                        <div
                          className="w-14 h-14 rounded-full mx-auto flex items-center justify-center"
                          style={{
                            background: 'rgba(198,161,91,0.05)',
                            border: '1px solid rgba(198,161,91,0.15)',
                          }}
                        >
                          <IconComponent />
                        </div>
                      )}
                    </div>

                    {/* Active label */}
                    {step.active && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="inline-block text-[10px] font-sans font-bold tracking-widest uppercase text-gold-400 bg-gold-400/10 border border-gold-400/20 px-3 py-1 mb-3"
                      >
                        VOCÊ ESTÁ AQUI
                      </motion.span>
                    )}

                    {/* Locked icon */}
                    {step.locked && (
                      <div className="flex justify-center mb-2">
                        <Lock className="w-3 h-3 text-chaos-500/40" strokeWidth={2} />
                      </div>
                    )}

                    {/* Step number */}
                    <p className={`text-xs font-sans tracking-widest mb-2 ${step.locked ? 'text-chaos-500/30' : 'text-gold-400/60'}`}>
                      {step.number}
                    </p>

                    {/* Step name */}
                    <h4 className={`font-display text-sm md:text-base font-light uppercase tracking-wider mb-3 ${
                      step.active
                        ? 'text-gold-400'
                        : step.locked
                          ? 'text-chaos-500/40'
                          : 'text-chaos-50'
                    }`}>
                      {step.name}
                    </h4>

                    {/* Step description */}
                    <p className={`text-xs leading-relaxed ${step.locked ? 'text-chaos-500/30 italic' : 'text-chaos-500/70'}`}>
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Mobile Timeline (vertical) */}
        <div className="lg:hidden relative">
          {/* Vertical connecting line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute top-0 bottom-0 left-[28px] w-px bg-gradient-to-b from-gold-400/50 via-gold-400/30 to-gold-400/10 origin-top"
          />

          {/* Traveling particles on vertical line */}
          <div className="absolute top-0 bottom-0 left-[26px] w-[5px] overflow-hidden pointer-events-none">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="particle-v absolute w-[5px] h-[5px] rounded-full"
                style={{
                  background: 'radial-gradient(circle, #C6A15B, transparent)',
                  boxShadow: '0 0 6px rgba(198,161,91,0.8)',
                  left: '0px',
                }}
              />
            ))}
          </div>

          <div className="space-y-8">
            {steps.map((step, index) => {
              const opacity = step.locked ? 0.4 : 1
              const IconComponent = stepIcons[index]
              return (
                <motion.div
                  key={step.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: opacity, x: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.3 + index * 0.12,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="flex gap-5 items-start"
                >
                  {/* Animated icon dot */}
                  <div className="relative flex-shrink-0 mt-1">
                    {step.active ? (
                      <div className="relative">
                        <div
                          className="active-glow w-14 h-14 rounded-full flex items-center justify-center"
                          style={{
                            background: 'radial-gradient(circle, rgba(198,161,91,0.2), transparent)',
                            border: '1px solid rgba(198,161,91,0.4)',
                          }}
                        >
                          <IconComponent />
                        </div>
                        <div
                          className="absolute -inset-3 rounded-full pointer-events-none"
                          style={{
                            background: 'radial-gradient(circle, rgba(198,161,91,0.1), transparent 70%)',
                          }}
                        />
                      </div>
                    ) : step.locked ? (
                      <div className="relative w-14 h-14 rounded-full flex items-center justify-center border border-chaos-500/20 overflow-hidden">
                        <IconComponent />
                        <div
                          className="vault-shimmer absolute inset-0"
                          style={{
                            background: 'linear-gradient(90deg, transparent, rgba(198,161,91,0.1), transparent)',
                          }}
                        />
                      </div>
                    ) : (
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center"
                        style={{
                          background: 'rgba(198,161,91,0.05)',
                          border: '1px solid rgba(198,161,91,0.15)',
                        }}
                      >
                        <IconComponent />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className={`relative ${step.locked ? 'overflow-hidden' : ''}`}>
                    {step.active && (
                      <span className="inline-block text-[10px] font-sans font-bold tracking-widest uppercase text-gold-400 bg-gold-400/10 border border-gold-400/20 px-3 py-1 mb-2">
                        VOCÊ ESTÁ AQUI
                      </span>
                    )}

                    <p className={`text-xs font-sans tracking-widest mb-1 ${step.locked ? 'text-chaos-500/30' : 'text-gold-400/60'}`}>
                      {step.number}
                    </p>

                    <h4 className={`font-display text-base sm:text-lg font-light uppercase tracking-wider mb-2 ${
                      step.active
                        ? 'text-gold-400'
                        : step.locked
                          ? 'text-chaos-500/40'
                          : 'text-chaos-50'
                    }`}>
                      {step.name}
                    </h4>

                    <p className={`text-sm leading-relaxed ${step.locked ? 'text-chaos-500/30 italic' : 'text-chaos-500/70'}`}>
                      {step.desc}
                    </p>

                    {/* Scanline overlay for locked step */}
                    {step.locked && (
                      <div className="scanline-overlay absolute inset-0 pointer-events-none" />
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
