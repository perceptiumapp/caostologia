'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLandingImages } from '@/hooks/useLandingImages'

export default function ChildrenOfFireSection() {
  const { images } = useLandingImages()
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  const handleCta = () => {
    const target = document.getElementById('entrevista')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="filhos-do-fogo"
      ref={sectionRef}
      className="py-28 sm:py-36 relative overflow-hidden"
      style={{ background: 'transparent' }}
    >
      {/* CSS Keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes emberFloat {
          0% { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
          10% { opacity: 1; }
          50% { transform: translateY(-40vh) translateX(20px) scale(0.6); opacity: 0.8; }
          100% { transform: translateY(-80vh) translateX(-10px) scale(0.2); opacity: 0; }
        }
        @keyframes smokeShift {
          0% { background-position: 0% 0%; }
          50% { background-position: 100% 100%; }
          100% { background-position: 0% 0%; }
        }
        @keyframes glowBorder {
          0% { border-color: rgba(198, 161, 91, 0.15); box-shadow: 0 0 15px rgba(198, 161, 91, 0.03); }
          50% { border-color: rgba(198, 161, 91, 0.4); box-shadow: 0 0 40px rgba(198, 161, 91, 0.08); }
          100% { border-color: rgba(198, 161, 91, 0.15); box-shadow: 0 0 15px rgba(198, 161, 91, 0.03); }
        }
        @keyframes cornerPulse {
          0% { opacity: 0.4; }
          50% { opacity: 1; }
          100% { opacity: 0.4; }
        }
        @keyframes splitRevealLeft {
          0% { clip-path: inset(0 50% 0 50%); opacity: 0; }
          100% { clip-path: inset(0 0 0 0); opacity: 1; }
        }
        @keyframes goldLineSwipe {
          0% { transform: scaleX(0); }
          50% { transform: scaleX(1); }
          100% { transform: scaleX(0); }
        }
      `}} />

      {/* Dramatic background image */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={images['landing-filhos-fogo']}
          alt="Dramatic mountain landscape"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.1 }}
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(180deg, #050505 0%, transparent 30%, transparent 70%, #050505 100%), linear-gradient(90deg, #050505 0%, transparent 30%, transparent 70%, #050505 100%)'
        }} />
      </div>

      {/* Smoke background effect with teal atmospheric layer */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at 30% 50%, rgba(198,161,91,0.03) 0%, transparent 50%), radial-gradient(ellipse at 70% 30%, rgba(13, 42, 53, 0.2) 0%, transparent 60%), radial-gradient(ellipse at 50% 80%, rgba(21, 58, 72, 0.1) 0%, transparent 50%)',
        backgroundSize: '200% 200%',
        animation: 'smokeShift 20s ease-in-out infinite',
      }} />

      {/* Atmospheric radial gold + teal glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-gradient-radial from-gold-400/[0.04] via-gold-600/[0.02] to-transparent rounded-full blur-[60px]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] rounded-full blur-[80px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(13, 42, 53, 0.12) 0%, transparent 60%)' }}
        />
      </div>

      {/* Subtle ember gradient at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[300px] bg-gradient-to-t from-[#1a0f05]/20 via-transparent to-transparent pointer-events-none" />

      {/* Fire embers - 15 golden particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              bottom: '-10px',
              left: `${5 + (i * 6.5) % 90}%`,
              width: `${2 + (i % 4)}px`,
              height: `${2 + (i % 4)}px`,
              borderRadius: '50%',
              backgroundColor: i % 3 === 0 ? '#C6A15B' : i % 3 === 1 ? '#D4B06A' : '#B8923E',
              boxShadow: `0 0 ${4 + (i % 3) * 3}px rgba(198,161,91,0.6)`,
              animation: `emberFloat ${6 + (i % 5) * 2}s ease-out infinite`,
              animationDelay: `${(i * 1.3) % 8}s`,
              opacity: 0,
            }}
          />
        ))}
      </div>

      <div className="w-full max-w-[900px] mx-auto px-5 sm:px-6 relative z-10">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-display font-light text-chaos-50 text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight text-center mb-12 sm:mb-16"
        >
          Talvez você sempre tenha sentido isso sem saber nomear.
        </motion.h2>

        {/* Body paragraphs */}
        <div className="space-y-6 text-center mb-14 sm:mb-18">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-chaos-500 text-base sm:text-lg leading-relaxed font-light"
          >
            A Caostologia fala com os que carregam uma chama antiga sem saber explicá-la.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-chaos-500 text-base sm:text-lg leading-relaxed font-light"
          >
            Com os que sentem que há algo errado no mundo adormecido.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-chaos-500 text-base sm:text-lg leading-relaxed font-light"
          >
            Com os que não foram apagados.
          </motion.p>
        </div>

        {/* Highlight block with glowing border */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative p-8 sm:p-10 mb-14 sm:mb-18"
          style={{
            backgroundColor: 'rgba(198, 161, 91, 0.03)',
            border: '1px solid rgba(198, 161, 91, 0.2)',
            animation: isInView ? 'glowBorder 4s ease-in-out infinite' : 'none',
          }}
        >
          {/* Pulsing corner accents */}
          <div className="absolute top-0 left-0 w-8 h-px bg-gold-400/50" style={{ animation: 'cornerPulse 3s ease-in-out infinite' }} />
          <div className="absolute top-0 left-0 w-px h-8 bg-gold-400/50" style={{ animation: 'cornerPulse 3s ease-in-out infinite' }} />
          <div className="absolute top-0 right-0 w-8 h-px bg-gold-400/50" style={{ animation: 'cornerPulse 3s ease-in-out infinite 0.5s' }} />
          <div className="absolute top-0 right-0 w-px h-8 bg-gold-400/50" style={{ animation: 'cornerPulse 3s ease-in-out infinite 0.5s' }} />
          <div className="absolute bottom-0 left-0 w-8 h-px bg-gold-400/50" style={{ animation: 'cornerPulse 3s ease-in-out infinite 1s' }} />
          <div className="absolute bottom-0 left-0 w-px h-8 bg-gold-400/50" style={{ animation: 'cornerPulse 3s ease-in-out infinite 1s' }} />
          <div className="absolute bottom-0 right-0 w-8 h-px bg-gold-400/50" style={{ animation: 'cornerPulse 3s ease-in-out infinite 1.5s' }} />
          <div className="absolute bottom-0 right-0 w-px h-8 bg-gold-400/50" style={{ animation: 'cornerPulse 3s ease-in-out infinite 1.5s' }} />

          <p className="text-chaos-50/90 text-base sm:text-lg leading-relaxed text-center font-light">
            Os Filhos do Fogo não são escolhidos. São os que ainda sentem incômodo diante do falso, fome diante do raso e revolta diante do domesticado.
          </p>
        </motion.div>

        {/* Closing powerful statement with split reveal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-14 sm:mb-18"
        >
          <div className="relative inline-block mb-3">
            <p
              className="font-display text-2xl sm:text-3xl md:text-4xl text-chaos-50 italic font-light leading-snug"
              style={{
                animation: isInView ? 'splitRevealLeft 1.2s ease-out 0.8s both' : 'none',
              }}
            >
              Você não está quebrado.
            </p>
            {/* Gold line swipe */}
            <div
              className="absolute left-0 right-0 top-1/2 h-px bg-gold-400/60"
              style={{
                transformOrigin: 'center',
                animation: isInView ? 'goldLineSwipe 1.2s ease-in-out 0.7s both' : 'none',
              }}
            />
          </div>
          <div className="relative inline-block">
            <p
              className="font-display text-2xl sm:text-3xl md:text-4xl text-gold-400 italic font-light leading-snug"
              style={{
                animation: isInView ? 'splitRevealLeft 1.2s ease-out 1.2s both' : 'none',
              }}
            >
              Você está sem mapa.
            </p>
            {/* Gold line swipe */}
            <div
              className="absolute left-0 right-0 top-1/2 h-px bg-gold-400/60"
              style={{
                transformOrigin: 'center',
                animation: isInView ? 'goldLineSwipe 1.2s ease-in-out 1.1s both' : 'none',
              }}
            />
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center"
        >
          <button
            onClick={handleCta}
            className="group relative inline-flex items-center gap-3 px-10 sm:px-14 py-4 sm:py-5 border border-gold-400 text-gold-400 text-xs font-sans font-medium tracking-[0.2em] uppercase overflow-hidden transition-all duration-500 hover:shadow-[0_0_60px_rgba(198,161,91,0.15)]"
          >
            <span className="relative z-10">QUERO DESCOBRIR SE ESSE CAMINHO É PARA MIM</span>
            <div className="absolute inset-0 bg-gold-400/0 group-hover:bg-gold-400/10 transition-all duration-500" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
