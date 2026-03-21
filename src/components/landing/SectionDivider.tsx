'use client'

import { motion } from 'framer-motion'

export default function SectionDivider() {
  return (
    <div className="relative flex items-center justify-center py-8 md:py-12">
      {/* CSS Keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes energyPulseLeft {
          0% { left: 0; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: calc(100% - 4px); opacity: 0; }
        }
        @keyframes energyPulseRight {
          0% { right: 0; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { right: calc(100% - 4px); opacity: 0; }
        }
        @keyframes diamondRotate {
          0% { transform: rotate(45deg); }
          100% { transform: rotate(405deg); }
        }
        @keyframes diamondGlow {
          0% { box-shadow: 0 0 4px rgba(198,161,91,0.2); }
          50% { box-shadow: 0 0 12px rgba(198,161,91,0.5); }
          100% { box-shadow: 0 0 4px rgba(198,161,91,0.2); }
        }
        @keyframes sparkFlash {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
          30% { transform: translate(-50%, -50%) scale(1.5); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
        }
      `}} />

      {/* Secondary thin lines (upper) */}
      <div className="absolute top-[calc(50%-5px)] left-1/2 -translate-x-1/2 flex items-center w-full max-w-[280px] sm:max-w-[440px] justify-center pointer-events-none" style={{ opacity: 0.15 }}>
        <div className="h-px flex-1 max-w-[120px] sm:max-w-[200px]" style={{
          background: 'linear-gradient(90deg, transparent, rgba(198, 161, 91, 0.3))',
        }} />
        <div className="mx-4 w-2" />
        <div className="h-px flex-1 max-w-[120px] sm:max-w-[200px]" style={{
          background: 'linear-gradient(90deg, rgba(198, 161, 91, 0.3), transparent)',
        }} />
      </div>

      {/* Secondary thin lines (lower) */}
      <div className="absolute top-[calc(50%+5px)] left-1/2 -translate-x-1/2 flex items-center w-full max-w-[280px] sm:max-w-[440px] justify-center pointer-events-none" style={{ opacity: 0.15 }}>
        <div className="h-px flex-1 max-w-[120px] sm:max-w-[200px]" style={{
          background: 'linear-gradient(90deg, transparent, rgba(198, 161, 91, 0.3))',
        }} />
        <div className="mx-4 w-2" />
        <div className="h-px flex-1 max-w-[120px] sm:max-w-[200px]" style={{
          background: 'linear-gradient(90deg, rgba(198, 161, 91, 0.3), transparent)',
        }} />
      </div>

      {/* Left line with energy pulse */}
      <motion.div
        className="h-px flex-1 max-w-[120px] sm:max-w-[200px] relative overflow-visible"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(198, 161, 91, 0.3))',
        }}
        initial={{ scaleX: 0, originX: 1 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {/* Energy dot traveling right */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-[4px] h-[4px] rounded-full"
          style={{
            backgroundColor: '#C6A15B',
            boxShadow: '0 0 8px rgba(198,161,91,0.8)',
            animation: 'energyPulseLeft 2.5s ease-in-out infinite',
            animationDelay: '1s',
          }}
        />
      </motion.div>

      {/* Diamond with rotation and glow — teal shadow accent */}
      <motion.div
        className="mx-4 w-2.5 h-2.5 border border-gold-400/40 relative"
        style={{
          backgroundColor: 'rgba(198, 161, 91, 0.08)',
          animation: 'diamondRotate 20s linear infinite, diamondGlow 3s ease-in-out infinite',
          filter: 'drop-shadow(0 0 6px rgba(13, 42, 53, 0.3))',
        }}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {/* Spark flash at center */}
        <div
          className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full pointer-events-none"
          style={{
            backgroundColor: 'rgba(198,161,91,0.6)',
            boxShadow: '0 0 10px rgba(198,161,91,0.8)',
            animation: 'sparkFlash 2.5s ease-out infinite',
            animationDelay: '2.1s',
          }}
        />
      </motion.div>

      {/* Right line with energy pulse */}
      <motion.div
        className="h-px flex-1 max-w-[120px] sm:max-w-[200px] relative overflow-visible"
        style={{
          background:
            'linear-gradient(90deg, rgba(198, 161, 91, 0.3), transparent)',
        }}
        initial={{ scaleX: 0, originX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {/* Energy dot traveling left */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-[4px] h-[4px] rounded-full"
          style={{
            backgroundColor: '#C6A15B',
            boxShadow: '0 0 8px rgba(198,161,91,0.8)',
            animation: 'energyPulseRight 2.5s ease-in-out infinite',
            animationDelay: '1s',
          }}
        />
      </motion.div>
    </div>
  )
}
