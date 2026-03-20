'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

// --- Gold particle confetti effect ---

function useGoldParticles(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
      opacity: number
      decay: number
      color: string
    }> = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const goldColors = [
      'rgba(198, 161, 91, ',
      'rgba(169, 128, 58, ',
      'rgba(212, 188, 130, ',
      'rgba(230, 211, 164, ',
    ]

    // Generate initial burst
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 200,
        y: canvas.height * 0.3,
        vx: (Math.random() - 0.5) * 8,
        vy: Math.random() * -6 - 2,
        size: Math.random() * 4 + 1,
        opacity: 1,
        decay: Math.random() * 0.008 + 0.003,
        color: goldColors[Math.floor(Math.random() * goldColors.length)],
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles = particles.filter((p) => p.opacity > 0)

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.06 // gravity
        p.vx *= 0.99
        p.opacity -= p.decay

        ctx.beginPath()
        ctx.fillStyle = p.color + p.opacity + ')'
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      })

      if (particles.length > 0) {
        animationId = requestAnimationFrame(animate)
      }
    }

    animationId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [canvasRef])
}

export default function ObrigadoPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useGoldParticles(canvasRef)

  const stepsData = [
    'Sua entrevista sera avaliada internamente',
    'Voce recebera um retorno em ate 7 dias uteis',
    'Se aprovado, recebera instrucoes para acessar o Esferium',
  ]

  return (
    <div className="relative min-h-screen bg-dark-800 flex items-center justify-center overflow-hidden">
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" />

      {/* Subtle radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(198,161,91,0.04)_0%,_transparent_70%)]" />

      <motion.div
        className="relative z-20 max-w-xl mx-auto px-6 py-16 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {/* Symbol */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-10"
        >
          <img
            src="/images/shared/simbolo-gold.png"
            alt="Caostologia"
            className="w-20 h-20 mx-auto object-contain"
          />
        </motion.div>

        {/* Title */}
        <motion.h1
          className="text-3xl md:text-4xl font-display text-gold-400 mb-8"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Sua entrevista foi recebida.
        </motion.h1>

        {/* Body text */}
        <motion.div
          className="space-y-4 mb-12"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-white/70 font-sans text-base leading-relaxed">
            Sua candidatura sera analisada com cuidado e atencao.
          </p>
          <p className="text-white/70 font-sans text-base leading-relaxed">
            Se houver compatibilidade, voce recebera orientacoes para iniciar sua jornada no
            Esferium.
          </p>
          <p className="text-white/50 font-sans text-sm leading-relaxed italic">
            O processo e seletivo. Nem todos avancam. E isso e parte do que torna essa jornada
            real.
          </p>
        </motion.div>

        {/* Next steps */}
        <motion.div
          className="bg-dark-600/50 border border-gold-400/10 rounded-xl p-6 mb-12 text-left"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h2 className="text-sm font-sans font-semibold text-gold-400/80 uppercase tracking-widest mb-4">
            Proximos passos
          </h2>
          <ol className="space-y-3">
            {stepsData.map((text, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-400 text-xs font-sans font-bold">
                  {i + 1}
                </span>
                <span className="text-white/60 font-sans text-sm leading-relaxed pt-0.5">
                  {text}
                </span>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full sm:w-auto px-8 py-3.5 bg-gold-400 hover:bg-gold-500 text-dark-800 font-sans font-bold text-sm tracking-widest uppercase rounded-lg transition-colors"
          >
            ENTRAR NO CANAL OFICIAL
          </a>

          <div>
            <Link
              href="/landing"
              className="inline-block text-gold-400/50 hover:text-gold-400 font-sans text-sm transition-colors mt-2"
            >
              Voltar ao inicio
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
