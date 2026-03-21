'use client'

import { motion } from 'framer-motion'
import { X, Check } from 'lucide-react'
import { useLandingImages } from '@/hooks/useLandingImages'

const negatives = [
  'fantasia',
  'performance espiritual',
  'vaidade simbólica',
  'espetáculo ritualístico vazio',
  'promessa emocional superficial',
]

const positives = [
  'ordem iniciática contemporânea',
  'método de reorganização interna',
  'caminho com disciplina, filtro e progressão real',
  'estrutura para quem quer clareza, força e direção',
]

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
} as const

function HexIcon({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <div className="relative flex-shrink-0 w-8 h-8 flex items-center justify-center">
      <svg viewBox="0 0 32 32" className="absolute inset-0 w-full h-full">
        <polygon
          points="16,1 29,8.5 29,23.5 16,31 3,23.5 3,8.5"
          fill="none"
          stroke={color}
          strokeWidth="1"
          opacity="0.4"
        />
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export default function DifferentiationSection() {
  const { images } = useLandingImages()
  return (
    <section
      className="relative py-20 sm:py-28 md:py-34 overflow-hidden"
      style={{ background: 'transparent' }}
    >
      <style jsx>{`
        @keyframes energyPulseUp {
          0% { transform: translateY(100%); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(-100%); opacity: 0; }
        }
        @keyframes holoBorder {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes pulseRing {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes strikethrough {
          0% { width: 0; }
          100% { width: 100%; }
        }
        @keyframes noiseShift {
          0% { transform: translate(0, 0); }
          10% { transform: translate(-2%, -2%); }
          20% { transform: translate(2%, 1%); }
          30% { transform: translate(-1%, 2%); }
          40% { transform: translate(1%, -1%); }
          50% { transform: translate(-2%, 2%); }
          60% { transform: translate(2%, -2%); }
          70% { transform: translate(-1%, 1%); }
          80% { transform: translate(1%, 2%); }
          90% { transform: translate(-2%, -1%); }
          100% { transform: translate(0, 0); }
        }
        .energy-dot {
          animation: energyPulseUp 3s ease-in-out infinite;
        }
        .energy-dot:nth-child(2) { animation-delay: 0.8s; }
        .energy-dot:nth-child(3) { animation-delay: 1.6s; }
        .energy-dot:nth-child(4) { animation-delay: 2.4s; }
        .holo-card:hover .holo-border {
          opacity: 1;
        }
        .holo-border {
          opacity: 0;
          transition: opacity 0.5s ease;
          background: linear-gradient(90deg, transparent, #C6A15B, #F3EAD8, #C6A15B, transparent);
          background-size: 200% 200%;
          animation: holoBorder 3s ease infinite;
        }
        .pulse-ring {
          animation: pulseRing 2s ease-out infinite;
        }
        .neg-item:hover .strike-line {
          animation: strikethrough 0.4s ease forwards;
        }
        .noise-overlay {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          animation: noiseShift 8s steps(10) infinite;
        }
      `}</style>

      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={images['landing-diferenciacao']}
          alt="Abstract geometric dark background"
          loading="lazy"
          className="w-full h-full object-cover"
          style={{ opacity: 0.06 }}
        />
      </div>

      {/* Teal atmospheric overlay — identidade do vídeo */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(13, 42, 53, 0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[900px] mx-auto px-5 sm:px-6">
        {/* Title */}
        <motion.h2
          className="font-sans text-xs sm:text-sm tracking-[0.2em] uppercase text-center mb-12 sm:mb-16"
          style={{ color: '#C6A15B' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          O que nos diferencia
        </motion.h2>

        {/* Two columns with energy divider */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 sm:gap-0 items-stretch">
          {/* Left: What it is NOT */}
          <motion.div
            className="glass-ios holo-card relative p-6 sm:p-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.01 }}
          >
            {/* Holographic border shimmer */}
            <div className="holo-border absolute inset-0 pointer-events-none" style={{ padding: '1px' }}>
              <div className="w-full h-full" style={{ background: '#050505' }} />
            </div>
            {/* Noise texture overlay */}
            <div className="noise-overlay absolute inset-0 pointer-events-none z-[1]" />

            <div className="relative z-[2]">
              <h3
                className="font-sans text-xs tracking-[0.15em] uppercase mb-6"
                style={{ color: 'rgba(243, 234, 216, 0.4)' }}
              >
                O que a Caostologia <span className="font-semibold">não</span> é
              </h3>
              <ul className="space-y-4">
                {negatives.map((item, i) => (
                  <motion.li
                    key={i}
                    className="neg-item flex items-center gap-3 relative group cursor-default"
                    custom={i}
                    variants={fadeIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <HexIcon color="rgba(220, 80, 80, 0.5)">
                      <X
                        size={14}
                        strokeWidth={1.5}
                        style={{ color: 'rgba(220, 80, 80, 0.6)' }}
                      />
                    </HexIcon>
                    <span
                      className="font-body text-sm sm:text-base relative"
                      style={{ color: 'rgba(243, 234, 216, 0.35)' }}
                    >
                      {item}
                      <span
                        className="strike-line absolute left-0 top-1/2 h-px bg-red-500/40"
                        style={{ width: 0 }}
                      />
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Central energy divider (desktop only) */}
          <div className="hidden md:flex flex-col items-center justify-center mx-4 sm:mx-8 relative" style={{ width: '2px' }}>
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to bottom, transparent, rgba(198, 161, 91, 0.3), rgba(198, 161, 91, 0.5), rgba(198, 161, 91, 0.3), transparent)',
              }}
            />
            {/* Traveling gold dots */}
            <div className="absolute inset-0 overflow-hidden">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="energy-dot absolute left-1/2 -translate-x-1/2 w-[6px] h-[6px] rounded-full"
                  style={{
                    background: 'radial-gradient(circle, #C6A15B, transparent)',
                    boxShadow: '0 0 8px 2px rgba(198, 161, 91, 0.6)',
                  }}
                />
              ))}
            </div>
            {/* Static node dots */}
            {[0, 25, 50, 75, 100].map((pos) => (
              <div
                key={pos}
                className="absolute left-1/2 -translate-x-1/2 w-[4px] h-[4px] rounded-full"
                style={{
                  top: `${pos}%`,
                  background: '#C6A15B',
                  boxShadow: '0 0 6px rgba(198, 161, 91, 0.5)',
                }}
              />
            ))}
          </div>

          {/* Right: What it IS */}
          <motion.div
            className="holo-card relative p-6 sm:p-8 overflow-hidden"
            style={{
              border: '1px solid rgba(198, 161, 91, 0.15)',
              background: 'rgba(198, 161, 91, 0.03)',
            }}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ scale: 1.01 }}
          >
            {/* Holographic border shimmer */}
            <div className="holo-border absolute inset-0 pointer-events-none" style={{ padding: '1px' }}>
              <div className="w-full h-full" style={{ background: 'rgba(198, 161, 91, 0.03)' }} />
            </div>
            {/* Noise texture overlay */}
            <div className="noise-overlay absolute inset-0 pointer-events-none z-[1]" />

            <div className="relative z-[2]">
              <h3
                className="font-sans text-xs tracking-[0.15em] uppercase mb-6"
                style={{ color: '#C6A15B' }}
              >
                O que a Caostologia <span className="font-semibold">é</span>
              </h3>
              <ul className="space-y-4">
                {positives.map((item, i) => (
                  <motion.li
                    key={i}
                    className="flex items-center gap-3 group"
                    custom={i}
                    variants={fadeIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <div className="relative flex-shrink-0">
                      <HexIcon color="rgba(198, 161, 91, 0.6)">
                        <Check
                          size={14}
                          strokeWidth={2}
                          style={{ color: '#C6A15B' }}
                        />
                      </HexIcon>
                      {/* Pulse ring on check */}
                      <div
                        className="pulse-ring absolute inset-0 rounded-full border border-gold-400/30 pointer-events-none"
                        style={{ animationDelay: `${i * 0.5}s` }}
                      />
                    </div>
                    <span
                      className="font-body text-sm sm:text-base"
                      style={{ color: 'rgba(243, 234, 216, 0.7)' }}
                    >
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
