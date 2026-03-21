'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useLandingImages } from '@/hooks/useLandingImages'

const painPoints = [
  'Não é apenas ansiedade.',
  'Não é apenas excesso de pensamento.',
  'Não é apenas dor.',
]

const checklistItems = [
  'você sente intensidade, mas falta direção',
  'já percebeu que rupturas sempre antecedem suas maiores mudanças',
  'está cansado de frases prontas, espiritualidade rasa e transformação sem estrutura',
  'sente que há algo maior em você, mas quer um caminho sério',
]

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
} as const

const painFadeIn = {
  hidden: (i: number) => ({
    opacity: 0,
    x: i % 2 === 0 ? -40 : 40,
    filter: 'blur(8px)',
  }),
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
} as const

const embers = Array.from({ length: 8 }, (_, i) => ({
  left: `${10 + Math.random() * 80}%`,
  delay: i * 1.2,
  duration: 6 + Math.random() * 4,
  size: 2 + Math.random() * 3,
}))

export default function IdentitySection() {
  const { images } = useLandingImages()
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const el = document.getElementById('entrevista')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="identificacao"
      className="relative py-20 sm:py-28 md:py-34 overflow-hidden"
      style={{ background: 'transparent' }}
    >
      {/* Custom keyframe animations */}
      <style jsx>{`
        @keyframes ember-float {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          10% { opacity: 0.7; }
          90% { opacity: 0.3; }
          100% { transform: translateY(-200px) scale(0.3); opacity: 0; }
        }
        @keyframes check-pulse {
          0%, 100% { box-shadow: 0 0 4px rgba(198,161,91,0.2), 0 0 8px rgba(198,161,91,0.1); }
          50% { box-shadow: 0 0 8px rgba(198,161,91,0.4), 0 0 16px rgba(198,161,91,0.2); }
        }
        @keyframes border-trace {
          0% { clip-path: polygon(0 0, 0 0, 0 0, 0 0); }
          25% { clip-path: polygon(0 0, 100% 0, 100% 0, 0 0); }
          50% { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); }
          100% { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); }
        }
      `}</style>

      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(198,161,91,0.03) 0px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, rgba(198,161,91,0.03) 0px, transparent 1px, transparent 60px)',
        }}
      />

      {/* Subtle gold radial gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 20%, rgba(198, 161, 91, 0.04) 0%, transparent 50%)',
        }}
      />

      {/* Teal atmospheric depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 30% 60%, rgba(13, 42, 53, 0.1) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 70% 30%, rgba(21, 58, 72, 0.06) 0%, transparent 50%)',
        }}
      />

      {/* Floating ember particles */}
      {embers.map((ember, i) => (
        <div
          key={i}
          className="absolute pointer-events-none z-[5]"
          style={{
            left: ember.left,
            bottom: '10%',
            width: ember.size,
            height: ember.size,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #C6A15B 0%, rgba(198,161,91,0.3) 70%, transparent 100%)',
            animation: `ember-float ${ember.duration}s ease-out ${ember.delay}s infinite`,
          }}
        />
      ))}

      <div className="relative z-10 w-full max-w-[1100px] mx-auto px-5 sm:px-6">
        {/* Section label - full width on top */}
        <motion.p
          className="font-sans text-xs sm:text-sm tracking-[0.2em] uppercase text-center mb-6"
          style={{ color: '#C6A15B' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Você se reconhece?
        </motion.p>

        {/* Main text - full width on top */}
        <motion.h2
          className="font-display font-light text-2xl sm:text-3xl md:text-4xl text-center leading-tight mb-12 md:mb-16"
          style={{ color: '#F3EAD8' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Você sente que existe algo em você que ainda não foi apagado.
        </motion.h2>

        {/* Split layout on desktop */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-14 mb-14">
          {/* Left: Dramatic image (hidden on mobile, shown on md+) */}
          <motion.div
            className="hidden md:block md:w-[45%] flex-shrink-0 relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative" style={{ clipPath: 'polygon(0 0, 100% 4%, 96% 100%, 4% 96%)' }}>
              <img
                src={images['landing-identidade']}
                alt="Contemplative person in shadows"
                loading="lazy"
                className="w-full h-full object-cover"
                style={{
                  minHeight: 420,
                  filter: 'grayscale(30%) contrast(1.1)',
                }}
              />
              {/* Gold-tinted overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(198,161,91,0.15) 0%, rgba(5,5,5,0.6) 60%, rgba(5,5,5,0.8) 100%)',
                  mixBlendMode: 'multiply',
                }}
              />
              {/* Dark bottom gradient for blend */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(5,5,5,0.7) 0%, transparent 40%)',
                }}
              />
            </div>
            {/* Animated gold border - traces in on view */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                border: '1px solid rgba(198,161,91,0.35)',
                clipPath: 'polygon(0 0, 100% 4%, 96% 100%, 4% 96%)',
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.6 }}
            />
          </motion.div>

          {/* Right: Content */}
          <div className="md:w-[55%]">
            {/* Pain points with dramatic entrance from alternating sides */}
            <div className="space-y-4 mb-12 text-center md:text-left">
              {painPoints.map((point, i) => (
                <motion.p
                  key={i}
                  className="font-display text-lg sm:text-xl md:text-2xl font-light italic"
                  style={{ color: 'rgba(243, 234, 216, 0.55)' }}
                  custom={i}
                  variants={painFadeIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {point}
                </motion.p>
              ))}
            </div>

            {/* Concluding text */}
            <motion.p
              className="font-body text-base sm:text-lg leading-relaxed text-center md:text-left mb-14 max-w-[640px]"
              style={{ color: 'rgba(243, 234, 216, 0.65)' }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              É o desconforto de quem percebe padrões, rejeita superficialidade e já entendeu que a
              maior prisão pode ser interna.
            </motion.p>

            {/* Checklist with glowing orbs */}
            <div className="space-y-5 mb-14 max-w-[560px] mx-auto md:mx-0">
              {checklistItems.map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-4"
                  custom={i}
                  variants={fadeIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {/* Glowing golden orb with check */}
                  <span
                    className="mt-0.5 flex-shrink-0 relative flex items-center justify-center"
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: 'radial-gradient(circle, rgba(198,161,91,0.2) 0%, rgba(198,161,91,0.05) 70%, transparent 100%)',
                      border: '1px solid rgba(198,161,91,0.3)',
                      animation: `check-pulse 3s ease-in-out ${i * 0.5}s infinite`,
                    }}
                  >
                    <Check size={14} strokeWidth={2.5} style={{ color: '#C6A15B' }} />
                  </span>
                  <span
                    className="font-body text-sm sm:text-base leading-relaxed"
                    style={{ color: 'rgba(243, 234, 216, 0.7)' }}
                  >
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a
            href="#entrevista"
            onClick={handleSmoothScroll}
            className="btn-primary px-8 py-3.5 text-sm tracking-[0.12em] uppercase font-sans inline-block"
          >
            Ver se sou compatível com o Esferium
          </a>
        </motion.div>
      </div>
    </section>
  )
}
