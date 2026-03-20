'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface SacredGeometryProps {
  className?: string
  size?: number
  animated?: boolean
}

export function SacredGeometry({ className = '', size = 500, animated = true }: SacredGeometryProps) {
  const duration = 120
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return <div className={className} style={{ width: size, height: size }} />

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <motion.svg
        viewBox="0 0 500 500"
        fill="none"
        className="w-full h-full"
        animate={animated ? { rotate: 360 } : undefined}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      >
        {/* Flower of Life - outer circles (pre-computed to avoid SSR hydration mismatch) */}
        {[
          [330, 250], [290, 319.28], [210, 319.28], [170, 250], [210, 180.72], [290, 180.72],
        ].map(([cx, cy], i) => (
          <circle
            key={`outer-${i}`}
            cx={cx}
            cy={cy}
            r="80"
            stroke="#C6A15B"
            strokeWidth="0.4"
            opacity="0.12"
          />
        ))}

        {/* Center circle */}
        <circle cx="250" cy="250" r="80" stroke="#C6A15B" strokeWidth="0.5" opacity="0.15" />

        {/* Inner rings */}
        <circle cx="250" cy="250" r="160" stroke="#C6A15B" strokeWidth="0.3" opacity="0.08" />
        <circle cx="250" cy="250" r="220" stroke="#C6A15B" strokeWidth="0.3" opacity="0.06" />

        {/* Hexagram */}
        <polygon
          points="250,110 371,180 371,320 250,390 129,320 129,180"
          stroke="#C6A15B"
          strokeWidth="0.4"
          opacity="0.1"
          fill="none"
        />

        {/* Inner triangle up */}
        <polygon
          points="250,130 360,310 140,310"
          stroke="#C6A15B"
          strokeWidth="0.3"
          opacity="0.08"
          fill="none"
        />

        {/* Inner triangle down */}
        <polygon
          points="250,370 360,190 140,190"
          stroke="#C6A15B"
          strokeWidth="0.3"
          opacity="0.08"
          fill="none"
        />

        {/* Center point with glow */}
        <circle cx="250" cy="250" r="4" fill="#C6A15B" opacity="0.4" />
        <circle cx="250" cy="250" r="2" fill="#C6A15B" opacity="0.8" />
      </motion.svg>

      {/* Counter-rotating inner layer */}
      <motion.svg
        viewBox="0 0 500 500"
        fill="none"
        className="absolute inset-0 w-full h-full"
        animate={animated ? { rotate: -360 } : undefined}
        transition={{ duration: duration * 1.5, repeat: Infinity, ease: 'linear' }}
      >
        {/* Metatron's cube connections (pre-computed) */}
        {[
          [350, 250, 150, 250], [336.6, 300, 163.4, 200], [300, 336.6, 200, 163.4],
          [250, 350, 250, 150], [200, 336.6, 300, 163.4], [163.4, 300, 336.6, 200],
        ].map(([x1, y1, x2, y2], i) => (
          <line key={`line-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#C6A15B" strokeWidth="0.3" opacity="0.06" />
        ))}

        {/* Vertex dots (pre-computed) */}
        {[
          [350, 250], [300, 336.6], [200, 336.6], [150, 250], [200, 163.4], [300, 163.4],
        ].map(([cx, cy], i) => (
          <circle key={`dot-${i}`} cx={cx} cy={cy} r="2" fill="#C6A15B" opacity="0.2" />
        ))}
      </motion.svg>
    </div>
  )
}

export function FloatingOrb({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      className={`absolute rounded-full pointer-events-none ${className}`}
      animate={{
        y: [0, -20, 0, 20, 0],
        opacity: [0.03, 0.06, 0.03],
        scale: [1, 1.1, 1, 0.9, 1],
      }}
      transition={{
        duration: 12,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    />
  )
}

export function AnimatedRing({
  size = 300,
  className = '',
  duration = 20,
}: {
  size?: number
  className?: string
  duration?: number
}) {
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      style={{ width: size, height: size }}
      animate={{ rotate: 360 }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
    >
      <svg viewBox="0 0 300 300" fill="none" className="w-full h-full">
        <circle
          cx="150"
          cy="150"
          r="140"
          stroke="#C6A15B"
          strokeWidth="0.5"
          opacity="0.1"
          strokeDasharray="8 12"
        />
        <circle
          cx="150"
          cy="150"
          r="120"
          stroke="#C6A15B"
          strokeWidth="0.3"
          opacity="0.06"
          strokeDasharray="4 16"
        />
      </svg>
    </motion.div>
  )
}

export function SpiralVortex({ className = '', size = 400 }: { className?: string; size?: number }) {
  // Generate spiral path with rounded values to avoid SSR hydration mismatch
  const points: string[] = []
  for (let i = 0; i < 720; i += 2) {
    const angle = (i * Math.PI) / 180
    const r = 5 + i * 0.25
    const x = Math.round((200 + r * Math.cos(angle)) * 100) / 100
    const y = Math.round((200 + r * Math.sin(angle)) * 100) / 100
    points.push(`${x},${y}`)
  }
  const spiralPath = `M ${points.join(' L ')}`

  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      style={{ width: size, height: size }}
      animate={{ rotate: 360 }}
      transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
    >
      <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
        <motion.path
          d={spiralPath}
          stroke="#C6A15B"
          strokeWidth="0.5"
          opacity="0.08"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  )
}
