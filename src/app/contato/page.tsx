'use client'

import { useState } from 'react'
import Link from 'next/link'
import { InputText } from '@/components'
import {
  PageTransition,
  AnimatedContainer,
} from '@/components/animations'
import { FloatingOrb, NoiseOverlay } from '@/components/effects'
import { apiClient } from '@/lib/api-client'

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    assunto: '',
    mensagem: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const response = await apiClient.sendContactMessage(formData)

      if (response.success) {
        setSubmitted(true)
        setFormData({ nome: '', email: '', assunto: '', mensagem: '' })
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        setError(response.message || 'Erro ao enviar mensagem')
      }
    } catch {
      setError('Erro ao enviar mensagem. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <PageTransition enableGlow={false}>
      <NoiseOverlay opacity={0.025} />
      <div className="min-h-screen" style={{ backgroundColor: '#050505' }}>

        {/* Hero */}
        <section className="relative py-32 sm:py-40 flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0B0B0D] to-[#050505]" />
            <FloatingOrb className="w-[500px] h-[500px] bg-[#C6A15B]/[0.03] blur-[140px] top-1/3 left-1/2 -translate-x-1/2" delay={0} />
          </div>

          <div className="relative z-10 text-center px-5">
            <AnimatedContainer delay={0.2} direction="up">
              <span className="text-[10px] font-sans font-medium tracking-[0.3em] uppercase text-[#C6A15B]/50 block mb-6">
                Contato
              </span>
            </AnimatedContainer>
            <AnimatedContainer delay={0.4} direction="up">
              <h1 className="font-display font-light text-[#F3EAD8] text-4xl sm:text-5xl md:text-6xl leading-tight mb-4">
                Entre em Contato
              </h1>
            </AnimatedContainer>
            <AnimatedContainer delay={0.5} direction="up">
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/40 to-transparent mx-auto mb-6" />
              <p className="text-[#A7A29A] max-w-xl mx-auto text-base leading-relaxed">
                Tem dúvidas sobre a Caostologia? Deseja saber mais sobre o processo de filiação?
                Estamos aqui para ajudar em sua jornada.
              </p>
            </AnimatedContainer>
          </div>
        </section>

        {/* Content */}
        <section className="py-20 sm:py-28 relative" style={{ backgroundColor: '#0B0B0D' }}>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/15 to-transparent" />

          <div className="w-full max-w-[1100px] mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

              {/* Info */}
              <AnimatedContainer delay={0} direction="left">
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-display font-light text-[#F3EAD8] mb-4">
                      Fale Conosco
                    </h2>
                    <p className="text-[#A7A29A] leading-relaxed">
                      A Caostologia é uma ordem que valoriza o diálogo consciente. Se você busca compreender
                      melhor nosso trabalho ou deseja iniciar sua jornada, entre em contato.
                    </p>
                  </div>

                  {/* Contact cards */}
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-5 border border-[#C6A15B]/10 transition-all duration-500 hover:border-[#C6A15B]/25" style={{ backgroundColor: '#141416' }}>
                      <div className="w-10 h-10 flex items-center justify-center bg-[#C6A15B]/10 flex-shrink-0">
                        <svg className="w-5 h-5 text-[#C6A15B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-[#F3EAD8] font-light font-display mb-1">Email</h3>
                        <p className="text-[#A7A29A]/70 text-sm">contato@caostologia.com.br</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-5 border border-[#C6A15B]/10 transition-all duration-500 hover:border-[#C6A15B]/25" style={{ backgroundColor: '#141416' }}>
                      <div className="w-10 h-10 flex items-center justify-center bg-[#C6A15B]/10 flex-shrink-0">
                        <svg className="w-5 h-5 text-[#C6A15B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-[#F3EAD8] font-light font-display mb-2">Redes Sociais</h3>
                        <div className="flex gap-4">
                          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-[#C6A15B]/70 hover:text-[#C6A15B] transition-colors text-sm">
                            Facebook
                          </a>
                          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-[#C6A15B]/70 hover:text-[#C6A15B] transition-colors text-sm">
                            Twitter
                          </a>
                          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-[#C6A15B]/70 hover:text-[#C6A15B] transition-colors text-sm">
                            Youtube
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border border-[#C6A15B]/8" style={{ backgroundColor: '#141416' }}>
                    <p className="text-[#A7A29A]/70 text-sm">
                      <strong className="text-[#F3EAD8]/80">Nota:</strong> Para questões sobre filiação, recomendamos preencher o{' '}
                      <Link href="/filiacao" className="text-[#C6A15B] hover:text-[#E6D3A4] underline underline-offset-2">
                        formulário de entrevista
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </AnimatedContainer>

              {/* Form */}
              <AnimatedContainer delay={0.2} direction="right">
                <div className="border border-[#C6A15B]/10 p-8 relative" style={{ backgroundColor: '#141416' }}>
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/20 to-transparent" />

                  <h2 className="text-xl sm:text-2xl font-display font-light text-[#F3EAD8] mb-6">
                    Envie uma Mensagem
                  </h2>

                  {submitted && (
                    <div className="mb-6 p-4 bg-green-900/20 border border-green-500/30">
                      <p className="text-green-400 font-medium text-sm">Mensagem enviada com sucesso!</p>
                      <p className="text-green-400/70 text-xs mt-1">Retornaremos em breve.</p>
                    </div>
                  )}

                  {error && (
                    <div className="mb-6 p-4 bg-red-900/20 border border-red-500/30">
                      <p className="text-red-400 font-medium text-sm">{error}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <InputText
                      label="Nome"
                      variant="dark"
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      required
                    />
                    <InputText
                      label="Email"
                      type="email"
                      variant="dark"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                    <InputText
                      label="Assunto"
                      variant="dark"
                      value={formData.assunto}
                      onChange={(e) => setFormData({ ...formData, assunto: e.target.value })}
                      required
                    />
                    <div>
                      <label className="block text-sm font-semibold text-[#F3EAD8]/80 mb-2">
                        Mensagem <span className="text-[#C6A15B] ml-1">*</span>
                      </label>
                      <textarea
                        value={formData.mensagem}
                        onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B0B0D] border border-[#C6A15B]/15 text-[#F3EAD8] focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/20 focus:border-[#C6A15B]/40 hover:border-[#C6A15B]/30 transition-all duration-200 min-h-[120px] placeholder:text-[#A7A29A]/50"
                        placeholder="Escreva sua mensagem aqui..."
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-8 py-4 border border-[#C6A15B] text-[#C6A15B] text-xs font-sans font-medium tracking-[0.15em] uppercase hover:bg-[#C6A15B]/10 hover:shadow-[0_0_30px_rgba(198,161,91,0.12)] transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Enviando...
                        </>
                      ) : (
                        'Enviar Mensagem'
                      )}
                    </button>
                  </form>
                </div>
              </AnimatedContainer>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
