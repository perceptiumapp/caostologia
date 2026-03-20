'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function OnlineCounter() {
  const [count, setCount] = useState(0)
  const [visible, setVisible] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Generate initial count between 134-177
    const initial = Math.floor(Math.random() * (177 - 134 + 1)) + 134
    setCount(initial)

    // Small delay before showing
    const showTimer = setTimeout(() => setVisible(true), 1500)

    // Fluctuate count every 5-12 seconds
    intervalRef.current = setInterval(() => {
      setCount((prev) => {
        const delta = Math.floor(Math.random() * 7) - 3 // -3 to +3
        const next = prev + delta
        // Keep between 98 and 177
        return Math.max(98, Math.min(177, next))
      })
    }, 5000 + Math.random() * 7000)

    return () => {
      clearTimeout(showTimer)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed bottom-20 sm:bottom-6 left-4 sm:left-6 z-[60] flex items-center gap-2.5 px-4 py-2.5 rounded-full"
          style={{
            background: 'rgba(5, 5, 5, 0.85)',
            border: '1px solid rgba(198, 161, 91, 0.2)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4), 0 0 15px rgba(198, 161, 91, 0.05)',
          }}
        >
          {/* Pulsing green dot */}
          <div className="relative flex items-center justify-center">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: '#4ADE80' }}
            />
            <div
              className="absolute w-2 h-2 rounded-full"
              style={{
                backgroundColor: '#4ADE80',
                animation: 'onlinePing 2s cubic-bezier(0, 0, 0.2, 1) infinite',
              }}
            />
          </div>

          {/* Counter */}
          <div className="flex items-center gap-1.5">
            <motion.span
              key={count}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-sm font-sans font-semibold tabular-nums"
              style={{ color: '#F3EAD8' }}
            >
              {count}
            </motion.span>
            <span
              className="text-xs font-sans"
              style={{ color: 'rgba(243, 234, 216, 0.5)' }}
            >
              online agora
            </span>
          </div>

          {/* CSS */}
          <style dangerouslySetInnerHTML={{ __html: `
            @keyframes onlinePing {
              0% { transform: scale(1); opacity: 0.75; }
              75%, 100% { transform: scale(2.5); opacity: 0; }
            }
          `}} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
