'use client'

import { motion } from 'framer-motion'
import { useLandingImages } from '@/hooks/useLandingImages'

const steps = [
  {
    label: 'Ruptura',
    description: 'O ponto de partida. A crise que precede toda mudança real.',
    symbol: (
      <svg width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true">
        <path
          d="M30 6L36 24H24L30 6Z"
          stroke="#C6A15B"
          strokeWidth="0.75"
          fill="rgba(198,161,91,0.06)"
          className="theory-stroke-anim"
          style={{ strokeDasharray: 80, strokeDashoffset: 80 }}
        />
        <line x1="21" y1="36" x2="39" y2="36" stroke="#C6A15B" strokeWidth="0.75" opacity="0.5" />
        <line x1="18" y1="42" x2="42" y2="42" stroke="#C6A15B" strokeWidth="0.5" opacity="0.3" />
        <line x1="24" y1="48" x2="36" y2="48" stroke="#C6A15B" strokeWidth="0.5" opacity="0.2" />
      </svg>
    ),
  },
  {
    label: 'Reorganização',
    description: 'O método aplicado. Estrutura onde antes havia apenas intensidade.',
    symbol: (
      <svg width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true">
        <circle
          cx="30" cy="30" r="21"
          stroke="#C6A15B"
          strokeWidth="0.75"
          opacity="0.5"
          className="theory-stroke-anim"
          style={{ strokeDasharray: 132, strokeDashoffset: 132 }}
        />
        <line x1="30" y1="12" x2="30" y2="48" stroke="#C6A15B" strokeWidth="0.5" opacity="0.4" />
        <line x1="12" y1="30" x2="48" y2="30" stroke="#C6A15B" strokeWidth="0.5" opacity="0.4" />
        <circle cx="30" cy="30" r="6" stroke="#C6A15B" strokeWidth="0.75" opacity="0.6" />
      </svg>
    ),
  },
  {
    label: 'Transmutação',
    description: 'A conquista. Caos transformado em direção, lucidez e soberania.',
    symbol: (
      <svg width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true">
        <polygon
          points="30,6 54,48 6,48"
          stroke="#C6A15B"
          strokeWidth="0.75"
          fill="rgba(198,161,91,0.06)"
          className="theory-stroke-anim"
          style={{ strokeDasharray: 140, strokeDashoffset: 140 }}
        />
        <circle cx="30" cy="33" r="7.5" stroke="#C6A15B" strokeWidth="0.5" opacity="0.5" />
        <circle cx="30" cy="33" r="2.25" fill="#C6A15B" opacity="0.6" />
      </svg>
    ),
  },
]

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
} as const

export default function TheorySection() {
  const { images } = useLandingImages()
  return (
    <section
      id="metodo"
      className="relative py-20 sm:py-28 md:py-34 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, rgba(11,11,13,0.6) 0%, rgba(5,5,6,0.4) 50%, rgba(11,11,13,0.6) 100%)' }}
    >
      {/* Custom keyframe animations */}
      <style jsx>{`
        @keyframes energy-pulse {
          0% { left: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
        @keyframes energy-pulse-v {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes stroke-draw {
          to { stroke-dashoffset: 0; }
        }
        .theory-stroke-anim {
          animation: stroke-draw 2s ease-out 0.5s forwards;
        }
        @keyframes text-glow-pulse {
          0%, 100% { text-shadow: 0 0 8px rgba(198,161,91,0.3), 0 0 16px rgba(198,161,91,0.1); }
          50% { text-shadow: 0 0 12px rgba(198,161,91,0.5), 0 0 24px rgba(198,161,91,0.2); }
        }
      `}</style>

      {/* Full-width background image - cosmic/digital earth */}
      <div className="absolute inset-0">
        <img
          src={images['landing-teoria']}
          alt="Cosmic digital earth background"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.08, filter: 'grayscale(100%)' }}
        />
        {/* Teal atmospheric overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 90% 70% at 50% 40%, rgba(13, 42, 53, 0.12) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Background noise/grain texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'repeating-conic-gradient(rgba(198,161,91,0.015) 0% 25%, transparent 0% 50%)',
          backgroundSize: '4px 4px',
          opacity: 0.8,
        }}
      />

      {/* Top border accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(198, 161, 91, 0.15), transparent)',
        }}
      />

      <div className="relative z-10 w-full max-w-[900px] mx-auto px-5 sm:px-6">
        {/* Title */}
        <motion.h2
          className="font-display font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-center leading-tight mb-10"
          style={{ color: '#F3EAD8' }}
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          O caos não é o seu inimigo.
        </motion.h2>

        {/* Paragraphs */}
        <div className="max-w-[680px] mx-auto space-y-6 mb-16 sm:mb-20">
          <motion.p
            className="font-body text-base sm:text-lg leading-relaxed text-center"
            style={{ color: 'rgba(243, 234, 216, 0.65)' }}
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            A maioria das pessoas tenta fugir do caos. A Caostologia começa quando você entende que
            ele é a origem.
          </motion.p>

          <motion.p
            className="font-body text-base sm:text-lg leading-relaxed text-center"
            style={{ color: 'rgba(243, 234, 216, 0.65)' }}
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Antes da forma, há ruptura. Antes da harmonia, há reorganização. Antes de qualquer
            nascimento real, existe instabilidade.
          </motion.p>

          <motion.p
            className="font-body text-base sm:text-lg leading-relaxed text-center"
            style={{ color: 'rgba(243, 234, 216, 0.65)' }}
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            O que destrói você não é o caos.{' '}
            <span
              style={{
                color: '#C6A15B',
                textShadow: '0 0 8px rgba(198,161,91,0.3), 0 0 16px rgba(198,161,91,0.1)',
                animation: 'text-glow-pulse 4s ease-in-out infinite',
                display: 'inline-block',
              }}
            >
              É atravessá-lo sem método.
            </span>
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection line (desktop only) with energy pulse */}
          <div className="hidden md:block absolute top-[48px] left-[16.67%] right-[16.67%] h-px z-0">
            <motion.div
              className="w-full h-full"
              style={{
                background:
                  'linear-gradient(90deg, rgba(198,161,91,0.1), rgba(198,161,91,0.3), rgba(198,161,91,0.1))',
              }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
            />
            {/* Traveling energy dots */}
            {[0, 1, 2].map((dot) => (
              <div
                key={dot}
                className="absolute top-[-2px]"
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: '50%',
                  background: '#C6A15B',
                  boxShadow: '0 0 6px rgba(198,161,91,0.6), 0 0 12px rgba(198,161,91,0.3)',
                  animation: `energy-pulse 3s ease-in-out ${dot * 1}s infinite`,
                }}
              />
            ))}
          </div>

          {/* Connection line (mobile only) with energy pulse */}
          <div className="md:hidden absolute top-0 bottom-0 left-[28px] w-px z-0">
            <motion.div
              className="w-full h-full"
              style={{
                background:
                  'linear-gradient(180deg, rgba(198,161,91,0.1), rgba(198,161,91,0.3), rgba(198,161,91,0.1))',
              }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
            />
            {/* Traveling energy dots (vertical) */}
            {[0, 1, 2].map((dot) => (
              <div
                key={dot}
                className="absolute left-[-2px]"
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: '50%',
                  background: '#C6A15B',
                  boxShadow: '0 0 6px rgba(198,161,91,0.6), 0 0 12px rgba(198,161,91,0.3)',
                  animation: `energy-pulse-v 3s ease-in-out ${dot * 1}s infinite`,
                }}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.label}
                className="flex md:flex-col items-start md:items-center gap-5 md:gap-4 text-left md:text-center group"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 + 0.2 }}
              >
                {/* Hexagonal symbol container with glassmorphism */}
                <div
                  className="flex-shrink-0 w-[72px] h-[72px] md:w-[96px] md:h-[96px] flex items-center justify-center transition-all duration-500"
                  style={{
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    background: 'rgba(198, 161, 91, 0.04)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    border: 'none',
                    position: 'relative',
                  }}
                >
                  {/* Hexagon border outline behind */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                      border: '1px solid rgba(198, 161, 91, 0.2)',
                    }}
                  />
                  {step.symbol}
                </div>

                <div>
                  <h3
                    className="font-sans text-xs sm:text-sm tracking-[0.2em] uppercase mb-2"
                    style={{ color: '#C6A15B' }}
                  >
                    {step.label}
                  </h3>
                  <p
                    className="font-body text-sm leading-relaxed max-w-[240px] md:mx-auto"
                    style={{ color: 'rgba(243, 234, 216, 0.55)' }}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom border accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(198, 161, 91, 0.15), transparent)',
        }}
      />
    </section>
  )
}
