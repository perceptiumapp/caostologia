'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLandingImages } from '@/hooks/useLandingImages'

const forYou = [
  'quer reorganização e não entretenimento',
  'aceita disciplina real',
  'suporta profundidade',
  'busca método e transformação concreta',
  'sente que precisa atravessar uma mudança verdadeira',
]

const notForYou = [
  'busca curiosidade passageira',
  'quer estética sem processo',
  'procura fantasia em vez de método',
  'não sustenta permanência',
  'deseja respostas rápidas sem confrontar a si mesmo',
]

export default function FitSection() {
  const { images } = useLandingImages()
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, rgba(11,11,13,0.6) 0%, rgba(5,5,6,0.4) 50%, rgba(11,11,13,0.6) 100%)' }}
    >
      {/* CSS Keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes traceBorderGold {
          0% { clip-path: inset(0 100% 100% 0); }
          25% { clip-path: inset(0 0 100% 0); }
          50% { clip-path: inset(0 0 0 0); }
          75% { clip-path: inset(0 0 0 0); }
          100% { clip-path: inset(0 0 0 0); }
        }
        @keyframes goldSparkTrail {
          0% { box-shadow: 0 0 0px rgba(198,161,91,0); }
          50% { box-shadow: 0 0 12px rgba(198,161,91,0.4); }
          100% { box-shadow: 0 0 0px rgba(198,161,91,0); }
        }
        @keyframes checkRing {
          0% { transform: scale(0.8); opacity: 0; }
          50% { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes xCrossOut {
          0% { transform: scale(0); }
          100% { transform: scale(1); }
        }
        @keyframes strikethroughAnim {
          0% { width: 0; }
          100% { width: 100%; }
        }
        @keyframes shieldPulse {
          0% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.6; transform: translate(-50%, -50%) scale(1.05); }
          100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
        }
        @keyframes letterSpacingExpand {
          0% { letter-spacing: 0.05em; }
          100% { letter-spacing: 0.2em; }
        }
      `}} />

      {/* Background image */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={images['landing-fit']}
          alt="Dramatic mountain clouds"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.06 }}
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(180deg, #0B0B0D 0%, transparent 20%, transparent 80%, #0B0B0D 100%)'
        }} />
        {/* Teal atmospheric mist */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 90% 60% at 50% 50%, rgba(13, 42, 53, 0.1) 0%, transparent 70%)'
        }} />
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/15 to-transparent" />

      <div className="w-full max-w-[1100px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        {/* Header with letter-spacing animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-14 sm:mb-18"
        >
          <h2
            className="font-display font-light text-chaos-50 text-3xl sm:text-4xl md:text-5xl leading-tight uppercase"
            style={{
              animation: isInView ? 'letterSpacingExpand 1.5s ease-out forwards' : 'none',
              letterSpacing: '0.05em',
            }}
          >
            ESTE CAMINHO É SELETIVO
          </h2>
        </motion.div>

        {/* Two columns with shield between */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 relative">
          {/* Shield/gate visual between columns - only on desktop */}
          <div className="hidden md:block absolute left-1/2 top-1/2 z-20 pointer-events-none">
            <svg
              width="48"
              height="60"
              viewBox="0 0 48 60"
              fill="none"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                animation: 'shieldPulse 3s ease-in-out infinite',
              }}
            >
              <path
                d="M24 2L4 14V32C4 44 24 58 24 58C24 58 44 44 44 32V14L24 2Z"
                stroke="rgba(198,161,91,0.4)"
                strokeWidth="1.5"
                fill="rgba(198,161,91,0.03)"
              />
              <path
                d="M24 10L12 18V30C12 38 24 48 24 48C24 48 36 38 36 30V18L24 10Z"
                stroke="rgba(198,161,91,0.2)"
                strokeWidth="1"
                fill="none"
              />
            </svg>
          </div>

          {/* FOR you - gold border traces itself */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="glass-ios relative p-8 sm:p-10"
          >
            {/* Animated gold border overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                border: '1px solid rgba(198,161,91,0.35)',
                animation: isInView ? 'traceBorderGold 2s ease-out 0.4s both' : 'none',
              }}
            />

            <h3 className="font-display text-lg sm:text-xl text-chaos-50 font-light uppercase tracking-wider mb-6">
              Este caminho <span className="text-gold-400">É</span> para você se:
            </h3>
            <div className="w-10 h-px bg-gold-400/30 mb-6" />

            <ul className="space-y-4">
              {forYou.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + index * 0.08,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="flex items-start gap-3"
                  style={{
                    animation: isInView ? `goldSparkTrail 1.5s ease-out ${0.5 + index * 0.15}s both` : 'none',
                  }}
                >
                  {/* Golden circular check with ring */}
                  <span
                    className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{
                      border: '1.5px solid #C6A15B',
                      animation: isInView ? `checkRing 0.6s ease-out ${0.4 + index * 0.1}s both` : 'none',
                    }}
                  >
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="#C6A15B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="text-chaos-500 text-sm sm:text-base leading-relaxed">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* NOT for you */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative p-8 sm:p-10 border border-chaos-600/50"
            style={{ backgroundColor: 'rgba(15, 15, 17, 0.6)' }}
          >
            <h3 className="font-display text-lg sm:text-xl text-chaos-50 font-light uppercase tracking-wider mb-6">
              Este caminho <span className="text-chaos-500/60">NÃO</span> é para você se:
            </h3>
            <div className="w-10 h-px bg-chaos-500/20 mb-6" />

            <ul className="space-y-4">
              {notForYou.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.4 + index * 0.08,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="flex items-start gap-3"
                >
                  {/* Red-to-gray X with crossout animation */}
                  <span
                    className="flex-shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center"
                    style={{
                      animation: isInView ? `xCrossOut 0.4s ease-out ${0.5 + index * 0.12}s both` : 'none',
                    }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M1 1L9 9M9 1L1 9" stroke="rgba(180,80,80,0.5)" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span className="text-chaos-500/60 text-sm sm:text-base leading-relaxed relative">
                    {item}
                    {/* Strikethrough animation */}
                    <span
                      className="absolute left-0 top-1/2 h-px bg-chaos-500/20"
                      style={{
                        animation: isInView ? `strikethroughAnim 0.8s ease-out ${0.7 + index * 0.15}s both` : 'none',
                      }}
                    />
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
