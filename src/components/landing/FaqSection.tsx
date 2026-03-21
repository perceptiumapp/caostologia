'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'A Caostologia é religião?',
    answer:
      'Não. A Caostologia é uma ordem filosófica e iniciática contemporânea. Não possui dogmas religiosos, não promete salvação e não exige fé cega. Exige método, disciplina e presença.',
  },
  {
    question: 'O que acontece depois da entrevista?',
    answer:
      'Sua entrevista será analisada internamente. Se houver compatibilidade, você receberá orientações para iniciar no Esferium. Nem todos os candidatos avançam.',
  },
  {
    question: 'O que é o Esferium?',
    answer:
      'O Esferium é o portal do início — o primeiro estágio da jornada. Aqui o neófito passa por reorganização de base, práticas por esferas e estudo pela Árvore do Conhecimento.',
  },
  {
    question: 'As aulas são online?',
    answer:
      'O Esferium possui componentes online e presenciais, conforme disponibilidade. A jornada prioriza aplicação prática e transformação real sobre consumo passivo de conteúdo.',
  },
  {
    question: 'Como funciona a progressão?',
    answer:
      'A progressão é baseada em maturidade e comprometimento, não em tempo. Após o Esferium, o membro pode avançar para a Câmara dos Fundamentos, Magnus e níveis reservados.',
  },
  {
    question: 'Quem pode entrar?',
    answer:
      'Qualquer pessoa que demonstre maturidade, integridade e disposição para um caminho real de reorganização interna. A entrada passa por entrevista e análise de compatibilidade.',
  },
  {
    question: 'Existe avaliação?',
    answer:
      'Sim. A entrada não é automática. Há uma entrevista de compatibilidade. Durante o Esferium, há acompanhamento e relatório final antes da progressão.',
  },
]

export default function FaqSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-32 relative overflow-hidden"
      style={{ background: 'transparent' }}
    >
      {/* CSS Keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes goldLineExtend {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
        @keyframes chevronMorph {
          0% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(90deg) scale(0.8); }
          100% { transform: rotate(180deg) scale(1); }
        }
        @keyframes faqGlowAccent {
          0% { box-shadow: -2px 0 8px rgba(198,161,91,0); }
          50% { box-shadow: -2px 0 12px rgba(198,161,91,0.15); }
          100% { box-shadow: -2px 0 8px rgba(198,161,91,0); }
        }
      `}} />

      {/* Geometric background pattern */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.025 }}>
        <svg width="100%" height="100%">
          <defs>
            <pattern id="faqDiamonds" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <rect x="25" y="0" width="10" height="10" transform="rotate(45 30 5)" fill="none" stroke="rgba(198,161,91,1)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#faqDiamonds)" />
        </svg>
      </div>

      {/* Teal atmospheric mist */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(13, 42, 53, 0.08) 0%, transparent 70%)'
      }} />

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/15 to-transparent" />

      <div className="w-full max-w-[800px] mx-auto px-5 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-14 sm:mb-18"
        >
          <h2 className="font-display font-light text-chaos-50 text-3xl sm:text-4xl md:text-5xl leading-tight uppercase tracking-wide">
            PERGUNTAS FREQUENTES
          </h2>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-0">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            const number = String(index + 1).padStart(2, '0')
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.1 + index * 0.06,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="border-b border-chaos-600/50 relative"
                style={{
                  borderLeft: isOpen ? '2px solid rgba(198,161,91,0.6)' : '2px solid transparent',
                  paddingLeft: isOpen ? '12px' : '12px',
                  transition: 'border-left 0.3s ease, box-shadow 0.3s ease',
                  animation: isOpen ? 'faqGlowAccent 3s ease-in-out infinite' : 'none',
                }}
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between py-5 sm:py-6 text-left group transition-colors duration-300"
                >
                  <div className="flex items-center gap-4 pr-4">
                    {/* Gold number */}
                    <span
                      className="font-display text-xs sm:text-sm font-light flex-shrink-0 transition-colors duration-300"
                      style={{
                        color: isOpen ? '#C6A15B' : 'rgba(198,161,91,0.3)',
                        minWidth: '24px',
                      }}
                    >
                      {number}
                    </span>
                    <span
                      className={`font-sans text-sm sm:text-base font-medium transition-colors duration-300 ${
                        isOpen ? 'text-gold-400' : 'text-chaos-50/80 group-hover:text-chaos-50'
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>
                  {/* Morphing chevron */}
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0, scale: isOpen ? 1.1 : 1 }}
                    transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-colors duration-300 ${
                        isOpen ? 'text-gold-400' : 'text-chaos-500/50'
                      }`}
                      strokeWidth={2}
                    />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="overflow-hidden"
                    >
                      {/* Gold line that extends before text */}
                      <div className="pl-10 mb-3">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.4, delay: 0.1 }}
                          className="h-px w-16 bg-gold-400/40"
                          style={{ transformOrigin: 'left' }}
                        />
                      </div>
                      <p className="text-chaos-500 text-sm sm:text-base leading-relaxed pb-6 pr-8 pl-10">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
