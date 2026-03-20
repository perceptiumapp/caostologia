'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Container } from '@/components'
import { MENSALIDADE, MensalidadeId } from '@/lib/stripe'

function MensalidadeContent() {
  const searchParams = useSearchParams()
  const [selectedPlano, setSelectedPlano] = useState<MensalidadeId>('anual')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showCancelMessage, setShowCancelMessage] = useState(false)

  useEffect(() => {
    if (searchParams.get('cancelado') === 'true') {
      setShowCancelMessage(true)
    }
  }, [searchParams])

  const handleCheckout = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          tipo: 'mensalidade',
          planoId: selectedPlano 
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao iniciar pagamento')
      }

      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error('URL de checkout não disponível')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao processar pagamento')
    } finally {
      setIsLoading(false)
    }
  }

  const planoSelecionado = MENSALIDADE[selectedPlano]

  return (
    <div className="min-h-screen py-12" style={{ backgroundColor: '#050505' }}>
      <Container>
        {/* Header */}
        <div className="text-center mb-12">
          <Image
            src="/images/shared/simbolo-gold.png"
            alt="Caostologia"
            width={56}
            height={56}
            className="w-14 h-14 mx-auto mb-4"
          />
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C6A15B]/50" />
            <span className="flex gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#C6A15B] to-[#E8D5A3]" /><span className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#C6A15B] to-[#E8D5A3]" /><span className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#C6A15B] to-[#E8D5A3]" /></span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C6A15B]/50" />
          </div>

          <h1 className="text-3xl md:text-4xl font-display text-[#F3EAD8] mb-4">
            Mensalidade de Membro
          </h1>
          <p className="text-[#A7A29A]/70 max-w-2xl mx-auto">
            Mantenha seu acesso completo à Ordem Caostologia.
            Escolha entre pagamento mensal ou anual com economia.
          </p>
        </div>

        {/* Aviso para membros */}
        <div className="max-w-2xl mx-auto mb-8 p-4 text-center bg-blue-900/20 border border-blue-500/30 rounded-lg">
          <p className="text-blue-300 text-sm flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Esta página é exclusiva para membros aprovados da Ordem.
          </p>
        </div>

        {/* Mensagem de cancelamento */}
        {showCancelMessage && (
          <div className="mb-8 p-4 text-center max-w-2xl mx-auto bg-yellow-900/20 border border-yellow-500/30 rounded-lg">
            <p className="text-yellow-300">
              Pagamento cancelado. Você pode tentar novamente quando quiser.
            </p>
            <button 
              onClick={() => setShowCancelMessage(false)}
              className="text-yellow-400 text-sm mt-2 hover:underline"
            >
              Fechar
            </button>
          </div>
        )}

        {/* Erro */}
        {error && (
          <div className="mb-8 p-4 text-center max-w-2xl mx-auto bg-red-900/20 border border-red-500/30 rounded-lg">
            <p className="text-red-300">{error}</p>
          </div>
        )}

        {/* Cards de Planos */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {(Object.entries(MENSALIDADE) as [MensalidadeId, typeof MENSALIDADE[MensalidadeId]][]).map(
            ([id, plano]) => {
              const isSelected = selectedPlano === id
              const isDestaque = 'destaque' in plano && plano.destaque

              return (
                <div
                  key={id}
                  onClick={() => setSelectedPlano(id)}
                  className={`relative cursor-pointer transition-all duration-300 ${
                    isDestaque ? 'md:-mt-4 md:mb-4' : ''
                  }`}
                >
                  <div className={`border rounded-2xl h-full transition-all duration-300 ${
                    isSelected
                      ? 'border-[#C6A15B]/40 shadow-lg ring-2 ring-[#C6A15B]/20'
                      : 'border-[#C6A15B]/10 hover:border-[#C6A15B]/30 hover:shadow-md'
                  }`} style={{ backgroundColor: '#141416' }}>
                    {/* Badge de destaque */}
                    {isDestaque && (
                      <div className="absolute -top-0 left-0 right-0 flex justify-center">
                        <span className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-[#C6A15B] to-[#C6A15B]/80 text-white text-xs font-bold tracking-wider rounded-b-lg">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                          </svg>
                          MELHOR OPÇÃO
                        </span>
                      </div>
                    )}

                    {/* Badge de economia */}
                    {'economia' in plano && (
                      <div className="absolute top-6 right-6">
                        <span className="px-3 py-1 bg-green-900/30 border border-green-500/30 text-green-400 text-xs font-bold rounded-full">
                          -{plano.economia}
                        </span>
                      </div>
                    )}

                    <div className="p-8 pt-10">
                      {/* Ícone do plano */}
                      <div className={`w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center ${
                        id === 'anual'
                          ? 'bg-gradient-to-br from-[#C6A15B]/20 to-[#C6A15B]/10 border border-[#C6A15B]/30'
                          : 'bg-[#1A1A1C] border border-[#C6A15B]/10'
                      }`}>
                        <span className={`w-3 h-3 rounded-full ${id === 'anual' ? 'bg-gradient-to-br from-[#C6A15B] to-[#E8D5A3]' : 'bg-gradient-to-br from-[#A7A29A] to-[#A7A29A]/60'}`} />
                      </div>

                      <h3 className={`text-2xl font-display mb-2 text-center ${
                        id === 'anual' ? 'text-[#C6A15B]' : 'text-[#F3EAD8]'
                      }`}>
                        {plano.nome}
                      </h3>
                      <p className="text-[#A7A29A]/70 text-sm text-center mb-6">{plano.descricao}</p>

                      {/* Preço */}
                      <div className="mb-8 p-6 rounded-lg border border-[#C6A15B]/10 text-center" style={{ backgroundColor: '#0B0B0D' }}>
                        <div className="flex items-baseline justify-center gap-1">
                          <span className="text-sm text-[#C6A15B]">R$</span>
                          <span className={`text-4xl font-bold ${id === 'anual' ? 'text-[#C6A15B]' : 'text-[#A7A29A]'}`}>
                            {plano.preco.toFixed(2).replace('.', ',')}
                          </span>
                          <span className="text-[#A7A29A]/70 text-sm">/{plano.intervalo}</span>
                        </div>
                        {'precoMensal' in plano && (
                          <p className="text-green-400 text-sm mt-2">
                            ≈ R$ {plano.precoMensal.toFixed(2).replace('.', ',')}/mês
                          </p>
                        )}
                        {'economiaValor' in plano && (
                          <p className="text-[#A7A29A]/50 text-xs mt-1">
                            Economia de R$ {plano.economiaValor.toFixed(2).replace('.', ',')}
                          </p>
                        )}
                      </div>

                      {/* Benefícios */}
                      <ul className="space-y-3 mb-8">
                        {plano.beneficios.map((beneficio, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm">
                            <svg
                              className={`w-5 h-5 flex-shrink-0 mt-0.5 ${id === 'anual' ? 'text-green-400' : 'text-[#C6A15B]'}`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-[#A7A29A]/70">{beneficio}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Seleção visual */}
                      <div className="flex items-center justify-center">
                        <div
                          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                            isSelected
                              ? 'border-[#C6A15B] bg-[#C6A15B]'
                              : 'border-[#A7A29A]/30 hover:border-[#C6A15B]/60'
                          }`}
                        >
                          {isSelected && (
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            }
          )}
        </div>

        {/* Resumo e botão de pagamento */}
        <div className="max-w-lg mx-auto border border-[#C6A15B]/10 rounded-2xl p-8 shadow-sm" style={{ backgroundColor: '#141416' }}>
          <div className="flex justify-between items-center mb-4">
            <span className="text-[#A7A29A]/70">Plano selecionado:</span>
            <span className="text-[#C6A15B] font-semibold font-display">
              {planoSelecionado.nome}
            </span>
          </div>
          <div className="flex justify-between items-center mb-8 pb-6 border-b border-[#C6A15B]/10">
            <span className="text-[#A7A29A]/70">Total:</span>
            <span className="text-3xl font-bold text-[#C6A15B]">
              R$ {planoSelecionado.preco.toFixed(2).replace('.', ',')}
            </span>
          </div>

          <button
            className="w-full px-8 py-4 bg-gradient-to-r from-[#C6A15B] to-[#C6A15B]/80 text-white font-semibold rounded-lg hover:from-[#C6A15B]/90 hover:to-[#C6A15B]/70 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            onClick={handleCheckout}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Processando...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Confirmar Pagamento
              </>
            )}
          </button>

          {/* Segurança */}
          <div className="mt-6 flex items-center justify-center gap-6 text-[#A7A29A]/50 text-xs">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Seguro
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#C6A15B]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z"/>
              </svg>
              Stripe
            </div>
          </div>
        </div>

        {/* Link para matrícula */}
        <div className="max-w-lg mx-auto mt-10 text-center border border-[#C6A15B]/10 rounded-xl p-6" style={{ backgroundColor: '#141416' }}>
          <p className="text-[#A7A29A]/70 text-sm mb-3">Ainda não é membro?</p>
          <Link href="/pagamento/matricula" className="text-[#C6A15B] hover:text-[#C6A15B]/80 transition-colors font-semibold inline-flex items-center gap-2">
            Pagar taxa de matrícula iniciática (R$ 497,00)
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </Container>
    </div>
  )
}

export default function PagamentoPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#050505' }}>
        <div className="text-center">
          <svg className="animate-spin w-8 h-8 text-[#C6A15B] mx-auto mb-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <p className="text-[#A7A29A]/70">Carregando...</p>
        </div>
      </div>
    }>
      <MensalidadeContent />
    </Suspense>
  )
}
