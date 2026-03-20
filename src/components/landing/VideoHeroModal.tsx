'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Play } from 'lucide-react'
import { useLandingImages } from '@/hooks/useLandingImages'

interface VideoHeroModalProps {
  /** YouTube video ID or full URL. If empty, shows placeholder */
  videoId?: string
}

export default function VideoHeroModal({ videoId = 'VIDEO_ID_AQUI' }: VideoHeroModalProps) {
  const { images } = useLandingImages()
  const [isOpen, setIsOpen] = useState(false)
  const [hasWatched, setHasWatched] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)

  const openModal = useCallback(() => {
    setIsOpen(true)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeModal = useCallback(() => {
    setIsOpen(false)
    setHasWatched(true)
    document.body.style.overflow = ''
  }, [])

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) closeModal()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, closeModal])

  // Scroll to entrevista after watching
  const handleCtaAfterVideo = () => {
    closeModal()
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('open-interview-form'))
    }, 300)
  }

  return (
    <>
      {/* CSS Animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes videoPlayPulse {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(198,161,91,0.4); }
          70% { transform: scale(1); box-shadow: 0 0 0 20px rgba(198,161,91,0); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(198,161,91,0); }
        }
        @keyframes videoGlowBorder {
          0%, 100% { border-color: rgba(198,161,91,0.3); }
          50% { border-color: rgba(198,161,91,0.6); }
        }
        @keyframes videoThumbnailZoom {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
      `}} />

      {/* Video CTA Thumbnail Card */}
      <motion.div
        className="relative w-full max-w-[560px] mx-auto cursor-pointer group"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        onClick={openModal}
      >
        {/* Thumbnail container */}
        <div
          className="relative w-full overflow-hidden rounded-sm"
          style={{
            aspectRatio: '16/9',
            border: '1px solid rgba(198,161,91,0.25)',
            animation: 'videoGlowBorder 4s ease-in-out infinite',
          }}
        >
          {/* YouTube thumbnail or placeholder */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{
              backgroundImage: videoId !== 'VIDEO_ID_AQUI'
                ? `url(https://img.youtube.com/vi/${videoId}/maxresdefault.jpg)`
                : `url(${images['landing-esferium']})`,
              animation: 'videoThumbnailZoom 8s ease-in-out infinite',
            }}
          />

          {/* Dark overlay */}
          <div
            className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-60"
            style={{
              background: 'linear-gradient(180deg, rgba(5,5,5,0.5) 0%, rgba(5,5,5,0.7) 50%, rgba(5,5,5,0.5) 100%)',
              opacity: 0.75,
            }}
          />

          {/* Scanlines overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
            }}
          />

          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full transition-all duration-500 group-hover:scale-110"
              style={{
                background: 'rgba(198, 161, 91, 0.15)',
                border: '2px solid rgba(198, 161, 91, 0.5)',
                backdropFilter: 'blur(8px)',
                animation: 'videoPlayPulse 2.5s ease-out infinite',
              }}
            >
              <Play
                className="w-8 h-8 sm:w-10 sm:h-10 ml-1"
                fill="rgba(198, 161, 91, 0.8)"
                stroke="none"
              />
            </div>
          </div>

          {/* Bottom text overlay */}
          <div className="absolute bottom-0 left-0 right-0 px-4 py-3 sm:px-6 sm:py-4">
            <div className="flex items-center justify-between">
              <div>
                <p
                  className="text-xs sm:text-sm font-sans font-medium uppercase tracking-[0.15em]"
                  style={{ color: '#C6A15B' }}
                >
                  Assista antes de prosseguir
                </p>
                <p
                  className="text-[0.65rem] sm:text-xs font-sans mt-0.5"
                  style={{ color: 'rgba(243, 234, 216, 0.45)' }}
                >
                  Descubra o que poucos sabem sobre a Caostologia
                </p>
              </div>
              <div
                className="flex-shrink-0 px-3 py-1 rounded-sm text-[0.6rem] sm:text-xs font-sans uppercase tracking-wider"
                style={{
                  background: 'rgba(198, 161, 91, 0.1)',
                  border: '1px solid rgba(198, 161, 91, 0.3)',
                  color: 'rgba(198, 161, 91, 0.7)',
                }}
              >
                ▶ Play
              </div>
            </div>
          </div>

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-gold-400/30" />
          <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-gold-400/30" />
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-gold-400/30" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-gold-400/30" />
        </div>

        {/* "Watched" badge */}
        {hasWatched && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute -top-2 -right-2 px-2 py-0.5 rounded-sm text-[0.6rem] font-sans uppercase tracking-wider z-10"
            style={{
              background: 'rgba(198, 161, 91, 0.9)',
              color: '#050505',
              fontWeight: 700,
            }}
          >
            ✓ Assistido
          </motion.div>
        )}
      </motion.div>

      {/* Video Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={overlayRef}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => {
              if (e.target === overlayRef.current) closeModal()
            }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0"
              style={{ background: 'rgba(0, 0, 0, 0.92)' }}
            />

            {/* Video container */}
            <motion.div
              className="relative w-full max-w-[900px] z-10"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Close button */}
              <button
                onClick={closeModal}
                className="absolute -top-12 right-0 p-2 transition-colors duration-300 hover:opacity-80 z-20"
                style={{ color: 'rgba(198, 161, 91, 0.6)' }}
                aria-label="Fechar vídeo"
              >
                <X size={24} strokeWidth={1.5} />
              </button>

              {/* Video iframe */}
              <div
                className="relative w-full overflow-hidden rounded-sm"
                style={{
                  aspectRatio: '16/9',
                  border: '1px solid rgba(198, 161, 91, 0.2)',
                  boxShadow: '0 0 60px rgba(198, 161, 91, 0.08)',
                }}
              >
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&color=white`}
                  title="Vídeo Caostologia"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                  style={{ border: 'none' }}
                />
              </div>

              {/* CTA below video */}
              <motion.div
                className="mt-6 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <button
                  onClick={handleCtaAfterVideo}
                  className="inline-flex items-center px-8 py-3.5 text-sm tracking-[0.12em] uppercase font-sans font-bold transition-all duration-500 hover:scale-105"
                  style={{
                    background: '#C6A15B',
                    color: '#050505',
                    boxShadow: '0 0 20px rgba(198, 161, 91, 0.2)',
                  }}
                >
                  Quero Iniciar Minha Entrevista
                </button>
                <p
                  className="mt-3 text-xs font-sans"
                  style={{ color: 'rgba(243, 234, 216, 0.35)' }}
                >
                  Feche o vídeo para continuar explorando a página
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
