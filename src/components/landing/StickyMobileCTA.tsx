'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function StickyMobileCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past ~100vh (hero section)
      const threshold = window.innerHeight
      setIsVisible(window.scrollY > threshold)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleClick = () => {
    window.dispatchEvent(new CustomEvent('open-interview-form'))
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 z-[90] lg:hidden"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <div
            className="px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
            style={{
              background: 'linear-gradient(135deg, #8A6A2F 0%, #C6A15B 50%, #8A6A2F 100%)',
              boxShadow: '0 -4px 24px rgba(0, 0, 0, 0.4)',
            }}
          >
            <button
              onClick={handleClick}
              className="w-full py-3 bg-dark-800/90 hover:bg-dark-800 text-gold-400 font-sans font-bold text-sm tracking-widest uppercase rounded-lg transition-colors"
            >
              INICIAR ENTREVISTA
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
