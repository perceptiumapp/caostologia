'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { BookOpen, Flame } from 'lucide-react'
import { useLandingImages } from '@/hooks/useLandingImages'

const changes = [
  'atenção muda',
  'escolhas mudam',
  'padrões começam a quebrar',
  'a vida começa a se reorganizar',
]

export default function EsferiumSection() {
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
      id="esferium"
      ref={sectionRef}
      className="py-24 sm:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, rgba(11,11,13,0.6) 0%, rgba(5,5,6,0.4) 50%, rgba(11,11,13,0.6) 100%)' }}
    >
      <style jsx>{`
        @keyframes portalRotate {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes concentricPulse {
          0% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.5); opacity: 0; }
          100% { transform: scale(1); opacity: 0.4; }
        }
        @keyframes concentricPulse2 {
          0% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.8); opacity: 0; }
          100% { transform: scale(1); opacity: 0.3; }
        }
        @keyframes sparkTravel {
          0% { transform: translateX(-8px); opacity: 0; }
          30% { opacity: 1; }
          100% { transform: translateX(4px); opacity: 0; }
        }
        @keyframes waveFlow {
          0% { d: path('M0,40 C200,10 400,70 600,40 C800,10 1000,70 1200,40'); }
          50% { d: path('M0,40 C200,70 400,10 600,40 C800,70 1000,10 1200,40'); }
          100% { d: path('M0,40 C200,10 400,70 600,40 C800,10 1000,70 1200,40'); }
        }
        @keyframes typewriterFade {
          0% { opacity: 0; transform: translateX(-10px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        .portal-ring {
          animation: portalRotate 30s linear infinite;
        }
        .concentric-ring-1 {
          animation: concentricPulse 3s ease-in-out infinite;
        }
        .concentric-ring-2 {
          animation: concentricPulse2 3s ease-in-out infinite 0.5s;
        }
        .spark-icon {
          animation: sparkTravel 1.5s ease-in-out infinite;
        }
        .card-3d {
          perspective: 800px;
          transform-style: preserve-3d;
          transition: transform 0.5s ease;
        }
        .card-3d:hover {
          transform: rotateY(-3deg) rotateX(2deg) translateY(-4px);
        }
        .wave-path {
          animation: waveFlow 6s ease-in-out infinite;
        }
      `}</style>

      {/* Portal/gateway background image with radial mask */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 20%, #0B0B0D 70%)',
            zIndex: 1,
          }}
        />
        <img
          src={images['landing-esferium']}
          alt="Cosmic nebula gateway"
          loading="lazy"
          className="w-full h-full object-cover"
          style={{ opacity: 0.12 }}
        />
      </div>

      {/* Teal atmospheric layer — identidade do vídeo (portal entre escuridão) */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 70% at 50% 40%, rgba(13, 42, 53, 0.2) 0%, transparent 70%)',
        }}
      />

      {/* Vertical golden ray of light (referência: luz saindo do portal no vídeo) */}
      <div
        className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] z-[2] pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent 10%, rgba(198,161,91,0.08) 30%, rgba(198,161,91,0.15) 50%, rgba(198,161,91,0.08) 70%, transparent 90%)',
          boxShadow: '0 0 40px 8px rgba(198,161,91,0.04), 0 0 80px 16px rgba(198,161,91,0.02)',
        }}
      />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400/60 to-transparent z-10" />

      {/* Ambient glow — gold + teal mist */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-400/[0.03] blur-[180px] rounded-full pointer-events-none z-[1]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] pointer-events-none z-[1]"
        style={{
          background: 'radial-gradient(ellipse, rgba(13, 42, 53, 0.1) 0%, transparent 60%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        {/* Header with portal ring */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-16 relative"
        >
          <span className="inline-block text-gold-400 text-xs font-sans font-semibold tracking-ultrawide uppercase mb-6">
            A PORTA DE ENTRADA
          </span>

          {/* Portal ring around title */}
          <div className="relative inline-block">
            <svg
              className="portal-ring absolute top-1/2 left-1/2 pointer-events-none"
              width="340"
              height="340"
              viewBox="0 0 340 340"
              style={{ marginTop: '-170px', marginLeft: '-170px' }}
            >
              <circle
                cx="170"
                cy="170"
                r="155"
                fill="none"
                stroke="rgba(198, 161, 91, 0.15)"
                strokeWidth="1"
                strokeDasharray="12 8 4 8"
              />
              <circle
                cx="170"
                cy="170"
                r="140"
                fill="none"
                stroke="rgba(198, 161, 91, 0.08)"
                strokeWidth="0.5"
                strokeDasharray="4 12"
              />
            </svg>
            <h2 className="font-display font-light text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none uppercase tracking-wide mb-4 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 bg-clip-text text-transparent">
              ESFERIUM
            </h2>
          </div>

          <p className="font-display text-lg sm:text-xl text-chaos-500 italic font-light">
            O portal do início
          </p>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-2xl mx-auto text-center mb-16 space-y-4"
        >
          <p className="text-chaos-50/80 text-base sm:text-lg leading-relaxed font-light">
            O Esferium é o limiar. Aqui você ainda não é membro. Você é neófito.
          </p>
          <p className="text-chaos-500 text-sm sm:text-base leading-relaxed">
            É o primeiro estágio — base, reorganização, estrutura.
          </p>
          <p className="text-chaos-500 text-sm sm:text-base leading-relaxed">
            Aqui você não busca respostas prontas. Você constrói condição interna para que respostas deixem de ser necessárias.
          </p>
        </motion.div>

        {/* Two 3D perspective cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="glass-ios card-3d relative p-8 sm:p-10 group"
          >
            {/* Top glow line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/0 group-hover:via-gold-400/50 to-transparent transition-all duration-700" />
            {/* Inner gold shadow */}
            <div className="absolute inset-0 shadow-inner-gold opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            {/* Glowing icon with concentric rings */}
            <div className="relative w-12 h-12 mb-4 flex items-center justify-center">
              <div className="concentric-ring-1 absolute inset-0 rounded-full border border-gold-400/20" />
              <div className="concentric-ring-2 absolute -inset-2 rounded-full border border-gold-400/10" />
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(198,161,91,0.15), transparent)',
                }}
              />
              <Flame className="w-5 h-5 text-gold-400/80 relative z-10" strokeWidth={1.5} />
            </div>

            <h3 className="font-display text-xl sm:text-2xl text-chaos-50 font-light uppercase tracking-wider mb-4">
              Treinamento por Esferas
            </h3>
            <div className="w-10 h-px bg-gold-400/30 mb-5" />
            <p className="text-chaos-500 text-sm sm:text-base leading-relaxed">
              Práticas ritualísticas sem teatralidade, entendidas como reprogramação de vida: hábitos, percepção, energia, atenção e postura diante do caos.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="glass-ios card-3d relative p-8 sm:p-10 group"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/0 group-hover:via-gold-400/50 to-transparent transition-all duration-700" />
            <div className="absolute inset-0 shadow-inner-gold opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            {/* Glowing icon with concentric rings */}
            <div className="relative w-12 h-12 mb-4 flex items-center justify-center">
              <div className="concentric-ring-1 absolute inset-0 rounded-full border border-gold-400/20" />
              <div className="concentric-ring-2 absolute -inset-2 rounded-full border border-gold-400/10" />
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(198,161,91,0.15), transparent)',
                }}
              />
              <BookOpen className="w-5 h-5 text-gold-400/80 relative z-10" strokeWidth={1.5} />
            </div>

            <h3 className="font-display text-xl sm:text-2xl text-chaos-50 font-light uppercase tracking-wider mb-4">
              Árvore do Conhecimento
            </h3>
            <div className="w-10 h-px bg-gold-400/30 mb-5" />
            <p className="text-chaos-500 text-sm sm:text-base leading-relaxed">
              Aulas didáticas que dão linguagem e estrutura ao caminho. Não é teoria por vaidade. É clareza para aquilo que será vivido.
            </p>
          </motion.div>
        </div>

        {/* What begins to change */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-16"
        >
          <h3 className="font-display text-lg sm:text-xl text-chaos-50 font-light uppercase tracking-wider mb-8">
            O que começa a mudar
          </h3>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            {changes.map((item, index) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.6 + index * 0.18,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="text-gold-400/80 text-sm font-sans tracking-wide italic flex items-center gap-2"
              >
                {/* Animated spark arrow */}
                <svg width="16" height="10" viewBox="0 0 16 10" className="flex-shrink-0">
                  <path
                    d="M0,5 L10,5 M8,2 L12,5 L8,8"
                    fill="none"
                    stroke="rgba(198,161,91,0.5)"
                    strokeWidth="1"
                    className="spark-icon"
                    style={{ animationDelay: `${index * 0.3}s` }}
                  />
                </svg>
                {item}
              </motion.span>
            ))}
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
            className="group relative inline-flex items-center gap-3 px-10 sm:px-14 py-4 sm:py-5 bg-gold-400 text-dark-800 text-xs font-sans font-bold tracking-[0.2em] uppercase overflow-hidden transition-all duration-500 hover:bg-gold-300 hover:shadow-gold-glow"
          >
            <span className="relative z-10">QUERO ENTRAR NO PROCESSO DE SELEÇÃO</span>
          </button>
        </motion.div>
      </div>

      {/* Energy wave at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-20 z-[2] overflow-hidden pointer-events-none">
        <svg
          viewBox="0 0 1200 80"
          preserveAspectRatio="none"
          className="w-full h-full"
          style={{ opacity: 0.15 }}
        >
          <path
            className="wave-path"
            d="M0,40 C200,10 400,70 600,40 C800,10 1000,70 1200,40"
            fill="none"
            stroke="#C6A15B"
            strokeWidth="1"
          />
          <path
            d="M0,50 C200,25 400,75 600,50 C800,25 1000,75 1200,50"
            fill="none"
            stroke="#C6A15B"
            strokeWidth="0.5"
            opacity="0.5"
          />
        </svg>
      </div>
    </section>
  )
}
