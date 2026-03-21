'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import ParticleField from '@/components/effects/ParticleField'
import { useLandingImages } from '@/hooks/useLandingImages'

export default function FinalCtaSection() {
  const { images } = useLandingImages()
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  const handleCta = () => {
    window.dispatchEvent(new CustomEvent('open-interview-form'))
  }

  return (
    <section
      id="entrevista"
      ref={sectionRef}
      className="py-28 sm:py-36 relative overflow-hidden border-t border-b border-gold-400/10"
      style={{ background: 'transparent' }}
    >
      {/* CSS Keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes portalRing1 {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes portalRing2 {
          0% { transform: translate(-50%, -50%) rotate(360deg); }
          100% { transform: translate(-50%, -50%) rotate(0deg); }
        }
        @keyframes portalRing3 {
          0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); }
          50% { transform: translate(-50%, -50%) rotate(180deg) scale(1.05); }
          100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); }
        }
        @keyframes heartbeatPulse {
          0% { transform: scale(1); box-shadow: 0 0 30px rgba(198,161,91,0.2); }
          4% { transform: scale(1.03); box-shadow: 0 0 50px rgba(198,161,91,0.35); }
          8% { transform: scale(1); box-shadow: 0 0 30px rgba(198,161,91,0.2); }
          12% { transform: scale(1.02); box-shadow: 0 0 40px rgba(198,161,91,0.3); }
          16% { transform: scale(1); box-shadow: 0 0 30px rgba(198,161,91,0.2); }
          100% { transform: scale(1); box-shadow: 0 0 30px rgba(198,161,91,0.2); }
        }
        @keyframes shimmerSweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes lightRay {
          0% { opacity: 0.03; transform: rotate(var(--ray-angle)) scaleY(1); }
          50% { opacity: 0.08; transform: rotate(var(--ray-angle)) scaleY(1.2); }
          100% { opacity: 0.03; transform: rotate(var(--ray-angle)) scaleY(1); }
        }
        @keyframes urgencyPulse {
          0% { opacity: 0.5; }
          50% { opacity: 1; }
          100% { opacity: 0.5; }
        }
      `}} />

      {/* Dramatic background image with radial mask */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={images['landing-cta-final']}
          alt="Cosmic nebula gateway"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.15 }}
        />
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at center, transparent 20%, #050505 70%)'
        }} />
      </div>

      {/* Particle Field background */}
      <div className="absolute inset-0">
        <ParticleField
          particleCount={60}
          speed={0.12}
          maxSize={1.5}
          showConnections
          connectDistance={100}
        />
      </div>

      {/* Light ray effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[0, 30, 60, 90, 120, 150].map((angle, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 w-[2px] origin-bottom"
            style={{
              height: '500px',
              background: 'linear-gradient(to top, rgba(198,161,91,0.1), transparent)',
              '--ray-angle': `${angle}deg`,
              transform: `rotate(${angle}deg)`,
              transformOrigin: 'bottom center',
              animation: `lightRay ${4 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.7}s`,
              marginLeft: '-1px',
              marginTop: '-250px',
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Animated portal rings */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Ring 1 - outer, slow */}
        <div
          className="absolute top-1/2 left-1/2 rounded-full"
          style={{
            width: '500px',
            height: '500px',
            border: '1px solid rgba(198,161,91,0.08)',
            animation: 'portalRing1 30s linear infinite',
            borderTopColor: 'rgba(198,161,91,0.25)',
          }}
        />
        {/* Ring 2 - middle, reverse */}
        <div
          className="absolute top-1/2 left-1/2 rounded-full"
          style={{
            width: '380px',
            height: '380px',
            border: '1px solid rgba(198,161,91,0.06)',
            animation: 'portalRing2 20s linear infinite',
            borderRightColor: 'rgba(198,161,91,0.2)',
          }}
        />
        {/* Ring 3 - inner, breathing */}
        <div
          className="absolute top-1/2 left-1/2 rounded-full"
          style={{
            width: '260px',
            height: '260px',
            border: '1px solid rgba(198,161,91,0.04)',
            animation: 'portalRing3 15s linear infinite',
            borderBottomColor: 'rgba(198,161,91,0.15)',
          }}
        />
      </div>

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-gold-400/[0.04] via-transparent to-transparent rounded-full pointer-events-none" />

      {/* Teal atmospheric abyss layer */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 100% 80% at 50% 50%, rgba(13, 42, 53, 0.15) 0%, transparent 60%)',
      }} />

      {/* Subtle gold border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />

      <div className="w-full max-w-[900px] mx-auto px-5 sm:px-6 relative z-10 text-center">
        {/* Display text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-8"
        >
          <h2 className="font-display font-light text-chaos-50 text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
            A porta está aberta.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-12 sm:mb-16"
        >
          <p className="font-display font-light text-chaos-500 text-xl sm:text-2xl md:text-3xl leading-snug italic">
            Mas nem todos estão prontos para atravessá-la.
          </p>
        </motion.div>

        {/* Body text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-chaos-500 text-base sm:text-lg leading-relaxed font-light max-w-2xl mx-auto mb-14 sm:mb-18"
        >
          Se você sente que já passou tempo demais sendo reorganizado por forças externas, talvez seja hora de iniciar o caminho de volta ao próprio centro.
        </motion.p>

        {/* Large CTA button with heartbeat pulse */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <button
            onClick={handleCta}
            className="group relative inline-flex items-center px-12 sm:px-16 py-5 sm:py-6 bg-gold-400 text-dark-800 text-xs sm:text-sm font-sans font-bold tracking-[0.2em] uppercase overflow-hidden transition-all duration-500 hover:bg-gold-300"
            style={{
              animation: 'heartbeatPulse 5s ease-in-out infinite',
            }}
          >
            {/* Shimmer sweep effect */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ overflow: 'hidden' }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                  animation: 'shimmerSweep 2s ease-in-out infinite',
                }}
              />
            </div>
            <span className="relative z-10">INICIAR MINHA ENTREVISTA AGORA</span>
          </button>

          {/* Urgency text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-6 text-xs font-sans tracking-widest uppercase"
            style={{
              color: 'rgba(198,161,91,0.5)',
              animation: 'urgencyPulse 3s ease-in-out infinite',
            }}
          >
            Vagas limitadas por ciclo
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
