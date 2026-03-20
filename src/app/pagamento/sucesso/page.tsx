'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Container } from '@/components'

interface SessionData {
  status: string
  paymentStatus: string
  customerEmail: string
  amountTotal: number
  metadata: {
    tipo: string
    planoId: string
    nome: string
  }
}

function SucessoContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const tipo = searchParams.get('tipo') || 'matricula'
  const [sessionData, setSessionData] = useState<SessionData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSession = async () => {
      if (!sessionId) {
        setError('Sessão não encontrada')
        setLoading(false)
        return
      }

      try {
        const response = await fetch(`/api/checkout?session_id=${sessionId}`)
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Erro ao verificar pagamento')
        }

        setSessionData(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao verificar pagamento')
      } finally {
        setLoading(false)
      }
    }

    fetchSession()
  }, [sessionId])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#050505' }}>
        <div className="text-center border border-[#C6A15B]/10 rounded-2xl p-10 shadow-sm" style={{ backgroundColor: '#141416' }}>
          <svg className="animate-spin w-8 h-8 text-[#C6A15B] mx-auto mb-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <p className="text-[#A7A29A]/70 font-display">Verificando pagamento...</p>
        </div>
      </div>
    )
  }

  if (error || !sessionData) {
    return (
      <div className="min-h-screen py-12" style={{ backgroundColor: '#050505' }}>
        <Container>
          <div className="max-w-lg mx-auto text-center border border-[#C6A15B]/10 rounded-2xl p-10 shadow-sm" style={{ backgroundColor: '#141416' }}>
            <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-yellow-900/20 border-2 border-yellow-500/30 flex items-center justify-center">
              <svg className="w-12 h-12 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h1 className="text-2xl font-display text-[#F3EAD8] mb-4">
              Não foi possível verificar o pagamento
            </h1>
            <p className="text-[#A7A29A]/70 mb-8">{error}</p>
            <Link
              href="/pagamento/matricula"
              className="inline-block px-8 py-3 bg-gradient-to-r from-[#C6A15B] to-[#C6A15B]/80 text-white font-semibold rounded-lg hover:from-[#C6A15B]/90 hover:to-[#C6A15B]/70 transition-all"
            >
              Voltar para Pagamento
            </Link>
          </div>
        </Container>
      </div>
    )
  }

  const isSuccess = sessionData.paymentStatus === 'paid'
  const isMatricula = tipo === 'matricula' || sessionData.metadata?.tipo === 'matricula'

  return (
    <div className="min-h-screen py-12" style={{ backgroundColor: '#050505' }}>
      <Container>
        <div className="max-w-lg mx-auto text-center">
          {/* Logo */}
          <Image
            src="/images/shared/simbolo-gold.png"
            alt="Caostologia"
            width={56}
            height={56}
            className="w-14 h-14 mx-auto mb-8"
          />

          {isSuccess ? (
            <div className="border border-[#C6A15B]/10 rounded-2xl p-10 shadow-sm" style={{ backgroundColor: '#141416' }}>
              {/* Ícone de sucesso */}
              <div className="relative w-28 h-28 mx-auto mb-8">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#C6A15B]/20 to-[#C6A15B]/10 flex items-center justify-center border-2 border-[#C6A15B]/30">
                  <span className="w-4 h-4 rounded-full bg-gradient-to-br from-[#C6A15B] to-[#E8D5A3]" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center shadow-lg border-2 border-[#141416]">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl font-display text-[#F3EAD8] mb-4">
                Pagamento Confirmado!
              </h1>

              <p className="text-[#A7A29A]/70 text-lg mb-10">
                {isMatricula
                  ? 'Sua matrícula foi confirmada! Bem-vindo ao curso de iniciação da Ordem Caostologia.'
                  : 'Sua mensalidade foi confirmada! Continue sua jornada na Ordem Caostologia.'
                }
              </p>

              {/* Detalhes */}
              <div className="border border-[#C6A15B]/10 rounded-xl p-6 mb-10 text-left" style={{ backgroundColor: '#0B0B0D' }}>
                <h2 className="text-lg font-display text-[#C6A15B] mb-6 text-center flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-gradient-to-br from-[#C6A15B] to-[#E8D5A3]" />
                  Detalhes da Compra
                </h2>
                <div className="space-y-4">
                  <div className="flex justify-between py-3 border-b border-[#C6A15B]/10">
                    <span className="text-[#A7A29A]/50">Tipo:</span>
                    <span className="text-[#F3EAD8] font-medium">
                      {isMatricula ? 'Taxa de Matrícula Iniciática' : 'Mensalidade'}
                    </span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-[#C6A15B]/10">
                    <span className="text-[#A7A29A]/50">Valor:</span>
                    <span className="text-[#C6A15B] font-bold">
                      R$ {sessionData.amountTotal.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-[#C6A15B]/10">
                    <span className="text-[#A7A29A]/50">Email:</span>
                    <span className="text-[#F3EAD8] font-medium text-sm">
                      {sessionData.customerEmail}
                    </span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-[#A7A29A]/50">Status:</span>
                    <span className="text-green-600 font-semibold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-500" />
                      Confirmado
                    </span>
                  </div>
                </div>
              </div>

              {/* Próximos passos */}
              <div className="border border-[#C6A15B]/10 rounded-xl p-6 mb-10" style={{ backgroundColor: '#0B0B0D' }}>
                <h3 className="text-[#C6A15B] font-display text-lg mb-6 flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-gradient-to-br from-[#C6A15B] to-[#E8D5A3]" />
                  Próximos Passos
                </h3>
                <ul className="text-left space-y-4">
                  {isMatricula ? (
                    <>
                      <li className="flex items-start gap-4">
                        <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C6A15B] to-[#C6A15B]/80 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">1</span>
                        <span className="text-[#A7A29A]/70 pt-1">Verifique seu email para receber as informações do curso</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C6A15B]/70 to-[#C6A15B]/50 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">2</span>
                        <span className="text-[#A7A29A]/70 pt-1">Aguarde o contato da Ordem com a data do curso de iniciação</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <span className="w-8 h-8 rounded-full bg-green-500 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">3</span>
                        <span className="text-[#A7A29A]/70 pt-1">Prepare-se para os 3 dias de imersão hermética</span>
                      </li>
                    </>
                  ) : (
                    <>
                      <li className="flex items-start gap-4">
                        <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C6A15B] to-[#C6A15B]/80 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">1</span>
                        <span className="text-[#A7A29A]/70 pt-1">Seu acesso continua ativo na plataforma Symphony</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C6A15B]/70 to-[#C6A15B]/50 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">2</span>
                        <span className="text-[#A7A29A]/70 pt-1">Explore os novos laboratórios e conteúdos</span>
                      </li>
                      <li className="flex items-start gap-4">
                        <span className="w-8 h-8 rounded-full bg-green-500 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">3</span>
                        <span className="text-[#A7A29A]/70 pt-1">Continue sua evolução na Ordem Caostologia</span>
                      </li>
                    </>
                  )}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {isMatricula ? (
                  <>
                    <Link 
                      href="/" 
                      className="px-6 py-3 bg-gradient-to-r from-[#C6A15B] to-[#C6A15B]/80 text-white font-semibold rounded-lg hover:from-[#C6A15B]/90 hover:to-[#C6A15B]/70 transition-all flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                      Voltar ao Início
                    </Link>
                    <Link 
                      href="/contato" 
                      className="px-6 py-3 border border-[#C6A15B]/30 text-[#C6A15B] font-semibold rounded-lg hover:bg-[#C6A15B]/10 transition-all flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Entrar em Contato
                    </Link>
                  </>
                ) : (
                  <>
                    <Link 
                      href="/symphony" 
                      className="px-6 py-3 bg-gradient-to-r from-[#C6A15B] to-[#C6A15B]/80 text-white font-semibold rounded-lg hover:from-[#C6A15B]/90 hover:to-[#C6A15B]/70 transition-all flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                      Acessar Symphony
                    </Link>
                    <Link 
                      href="/" 
                      className="px-6 py-3 border border-[#C6A15B]/30 text-[#C6A15B] font-semibold rounded-lg hover:bg-[#C6A15B]/10 transition-all flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                      Voltar ao Início
                    </Link>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="border border-[#C6A15B]/10 rounded-2xl p-10 shadow-sm" style={{ backgroundColor: '#141416' }}>
              {/* Status pendente */}
              <div className="w-28 h-28 mx-auto mb-8 rounded-full bg-yellow-900/20 border-2 border-yellow-500/30 flex items-center justify-center">
                <svg className="w-14 h-14 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>

              <h1 className="text-3xl font-display text-[#F3EAD8] mb-4">
                Pagamento em Processamento
              </h1>

              <p className="text-[#A7A29A]/70 text-lg mb-10">
                Seu pagamento está sendo processado. Você receberá um email de confirmação em breve.
              </p>

              <Link 
                href="/" 
                className="inline-block px-8 py-3 bg-gradient-to-r from-[#C6A15B] to-[#C6A15B]/80 text-white font-semibold rounded-lg hover:from-[#C6A15B]/90 hover:to-[#C6A15B]/70 transition-all"
              >
                Voltar ao Início
              </Link>
            </div>
          )}
        </div>
      </Container>
    </div>
  )
}

export default function SucessoPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#050505' }}>
        <div className="text-center border border-[#C6A15B]/10 rounded-2xl p-10 shadow-sm" style={{ backgroundColor: '#141416' }}>
          <svg className="animate-spin w-8 h-8 text-[#C6A15B] mx-auto mb-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <p className="text-[#A7A29A]/70 font-display">Carregando...</p>
        </div>
      </div>
    }>
      <SucessoContent />
    </Suspense>
  )
}
