'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Play } from 'lucide-react'
import { ParticleField } from '@/components/effects'
import { useLandingImages } from '@/hooks/useLandingImages'

export default function VideoGateSection() {
  const { images } = useLandingImages()
  const [onlineCount, setOnlineCount] = useState(0)
  const [showContent, setShowContent] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const videoId = 'VIDEO_ID_AQUI' // Will be configurable from admin

  useEffect(() => {
    // Generate initial count between 98-177
    const initial = Math.floor(Math.random() * (177 - 98 + 1)) + 98
    setOnlineCount(initial)

    // Show content with delay
    const timer = setTimeout(() => setShowContent(true), 300)

    // Fluctuate count every 5-12 seconds
    const interval = setInterval(() => {
      setOnlineCount(prev => {
        const delta = Math.floor(Math.random() * 7) - 3
        return Math.max(98, Math.min(177, prev + delta))
      })
    }, 5000 + Math.random() * 7000)

    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [])

  const handleScrollDown = () => {
    const heroSection = document.getElementById('hero-section')
    if (heroSection) heroSection.scrollIntoView({ behavior: 'smooth' })
  }

  const handleStartInterview = () => {
    window.dispatchEvent(new CustomEvent('open-interview-form'))
  }

  const isPlaceholder = videoId === 'VIDEO_ID_AQUI'

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden" style={{ background: 'transparent' }}>
      {/* CSS Animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes gateGlowBorder {
          0%, 100% { border-color: rgba(198,161,91,0.15); box-shadow: 0 0 20px rgba(198,161,91,0.03); }
          50% { border-color: rgba(198,161,91,0.4); box-shadow: 0 0 40px rgba(198,161,91,0.08); }
        }
        @keyframes gatePulsePlay {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(198,161,91,0.4); }
          70% { transform: scale(1); box-shadow: 0 0 0 25px rgba(198,161,91,0); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(198,161,91,0); }
        }
        @keyframes gateOnlinePing {
          0% { transform: scale(1); opacity: 0.75; }
          75%, 100% { transform: scale(2.5); opacity: 0; }
        }
        @keyframes gateScanline {
          0% { top: -2px; }
          100% { top: 100%; }
        }
        @keyframes gateCornerTrace {
          0% { width: 0; height: 0; }
          50% { width: 100%; height: 0; }
          100% { width: 100%; height: 100%; }
        }
      `}} />

      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 30%, rgba(198,161,91,0.03) 0%, transparent 60%)' }} />
        {/* Teal atmospheric depth */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 100% 80% at 50% 50%, rgba(13,42,53,0.15) 0%, transparent 65%)' }} />
        <ParticleField
          particleCount={40}
          color="198, 161, 91"
          maxSize={1.5}
          speed={0.15}
          connectDistance={80}
          showConnections={true}
        />
      </div>

      {/* ═══ LOGO IMPONENTE — Símbolo sagrado atrás do vídeo ═══ */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-[1]">
        {/* Outer ambient glow — dourado + teal */}
        <div className="absolute w-[700px] h-[700px] sm:w-[900px] sm:h-[900px] rounded-full" style={{
          background: 'radial-gradient(circle, rgba(198,161,91,0.05) 0%, rgba(13,42,53,0.06) 40%, transparent 70%)',
          filter: 'blur(40px)',
        }} />

        {/* Logo grande no fundo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.png"
          alt=""
          aria-hidden="true"
          className="w-[420px] h-[420px] sm:w-[550px] sm:h-[550px] md:w-[680px] md:h-[680px] lg:w-[780px] lg:h-[780px] object-contain select-none"
          style={{
            opacity: 0.06,
            filter: 'drop-shadow(0 0 60px rgba(198,161,91,0.15)) drop-shadow(0 0 120px rgba(198,161,91,0.08))',
          }}
          draggable={false}
        />
      </div>

      {/* Animated scan line */}
      <div
        className="absolute left-0 right-0 h-[1px] pointer-events-none z-20"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(198,161,91,0.08) 20%, rgba(198,161,91,0.12) 50%, rgba(198,161,91,0.08) 80%, transparent 100%)',
          animation: 'gateScanline 10s linear infinite',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[860px] mx-auto px-5 sm:px-6 py-16">
        {/* Top label */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={showContent ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p
            className="text-xs sm:text-sm font-sans uppercase tracking-[0.3em] font-medium"
            style={{ color: 'rgba(198,161,91,0.6)' }}
          >
            O Chamado
          </p>
          <div className="mt-3 w-12 h-[1px] mx-auto" style={{ background: 'linear-gradient(90deg, transparent, rgba(198,161,91,0.4), transparent)' }} />
        </motion.div>

        {/* Video container */}
        <motion.div
          className="relative w-full mx-auto mb-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={showContent ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div
            className="relative w-full overflow-hidden rounded-sm"
            style={{
              aspectRatio: '16/9',
              border: '1px solid rgba(198,161,91,0.2)',
              animation: 'gateGlowBorder 5s ease-in-out infinite',
            }}
          >
            {isPlaying || !isPlaceholder ? (
              /* YouTube iframe */
              <iframe
                src={`https://www.youtube.com/embed/${isPlaceholder ? 'dQw4w9WgXcQ' : videoId}?autoplay=${isPlaying ? 1 : 0}&rel=0&modestbranding=1&color=white`}
                title="Video Caostologia - O Chamado"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
                style={{ border: 'none' }}
              />
            ) : (
              /* Thumbnail placeholder */
              <div
                className="absolute inset-0 cursor-pointer group"
                onClick={() => setIsPlaying(true)}
              >
                {/* Background image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${images['landing-hero']})` }}
                />
                {/* Dark overlay */}
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(5,5,5,0.6) 0%, rgba(5,5,5,0.75) 50%, rgba(5,5,5,0.6) 100%)' }} />
                {/* Scanlines */}
                <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px)' }} />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full transition-all duration-500 group-hover:scale-110"
                    style={{
                      background: 'rgba(198,161,91,0.12)',
                      border: '2px solid rgba(198,161,91,0.5)',
                      backdropFilter: 'blur(8px)',
                      animation: 'gatePulsePlay 2.5s ease-out infinite',
                    }}
                  >
                    <Play className="w-8 h-8 sm:w-10 sm:h-10 ml-1" fill="rgba(198,161,91,0.8)" stroke="none" />
                  </div>
                </div>

                {/* Bottom text */}
                <div className="absolute bottom-0 left-0 right-0 px-4 py-3 sm:px-6 sm:py-4">
                  <p className="text-xs sm:text-sm font-sans font-medium uppercase tracking-[0.15em]" style={{ color: '#C6A15B' }}>
                    Assista antes de prosseguir
                  </p>
                  <p className="text-[0.65rem] sm:text-xs font-sans mt-0.5" style={{ color: 'rgba(243,234,216,0.45)' }}>
                    Descubra o que poucos sabem sobre a Caostologia
                  </p>
                </div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t border-l" style={{ borderColor: 'rgba(198,161,91,0.3)' }} />
                <div className="absolute top-0 right-0 w-6 h-6 border-t border-r" style={{ borderColor: 'rgba(198,161,91,0.3)' }} />
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l" style={{ borderColor: 'rgba(198,161,91,0.3)' }} />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r" style={{ borderColor: 'rgba(198,161,91,0.3)' }} />
              </div>
            )}
          </div>
        </motion.div>

        {/* CTA below video */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={showContent ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          <button
            onClick={handleStartInterview}
            className="inline-flex items-center px-8 py-3.5 text-sm tracking-[0.12em] uppercase font-sans font-bold transition-all duration-500 hover:scale-105 w-full sm:w-auto justify-center"
            style={{
              background: '#C6A15B',
              color: '#050505',
              boxShadow: '0 0 25px rgba(198,161,91,0.15)',
            }}
          >
            Quero Iniciar Minha Entrevista
          </button>
          <p className="mt-4 text-xs font-sans" style={{ color: 'rgba(243,234,216,0.35)' }}>
            Assista o video completo antes de prosseguir
          </p>
        </motion.div>
      </div>

      {/* Online counter - bottom left corner */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={showContent ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="absolute bottom-24 left-4 sm:left-6 z-20 flex items-center gap-2.5 px-4 py-2.5 rounded-full"
        style={{
          background: 'rgba(5,5,5,0.85)',
          border: '1px solid rgba(198,161,91,0.2)',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
        }}
      >
        <div className="relative flex items-center justify-center">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#4ADE80' }} />
          <div className="absolute w-2 h-2 rounded-full" style={{ backgroundColor: '#4ADE80', animation: 'gateOnlinePing 2s cubic-bezier(0, 0, 0.2, 1) infinite' }} />
        </div>
        <div className="flex items-center gap-1.5">
          <motion.span
            key={onlineCount}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-sm font-sans font-semibold tabular-nums"
            style={{ color: '#F3EAD8' }}
          >
            {onlineCount}
          </motion.span>
          <span className="text-xs font-sans" style={{ color: 'rgba(243,234,216,0.5)' }}>
            online agora
          </span>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-10"
        initial={{ opacity: 0 }}
        animate={showContent ? { opacity: 1 } : {}}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <span className="text-[0.625rem] font-sans uppercase tracking-[0.2em]" style={{ color: 'rgba(198,161,91,0.4)' }}>
          Explorar
        </span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={18} strokeWidth={1} style={{ color: 'rgba(198,161,91,0.4)' }} />
        </motion.div>
      </motion.button>
    </section>
  )
}
