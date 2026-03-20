'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Container } from '@/components'
import { MATRICULA } from '@/lib/stripe'

export default function MatriculaPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleCheckout = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          tipo: 'matricula',
          planoId: 'matricula' 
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

  return (
    <div className="min-h-screen py-12" style={{ backgroundColor: '#050505' }}>
      <Container className="relative z-10">
        {/* Header */}
        <div className="text-center pt-8 pb-8">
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
          <h1 className="text-2xl md:text-4xl font-display text-[#F3EAD8] mb-2">
            Taxa de Matrícula Iniciática
          </h1>
          <p className="text-[#A7A29A]/70 max-w-lg mx-auto text-sm">
            A taxa garante seu acesso ao <span className="text-[#C6A15B] font-semibold">curso de iniciação de 3 dias</span>.
          </p>
        </div>

        {/* Erro */}
        {error && (
          <div className="mb-8 p-4 text-center max-w-lg mx-auto bg-red-900/20 border border-red-500/30 rounded-lg">
            <p className="text-red-300">{error}</p>
          </div>
        )}

        {/* Card de Matrícula Principal */}
        <div className="max-w-lg mx-auto">
          <div className="border border-[#C6A15B]/10 rounded-2xl shadow-sm overflow-hidden" style={{ backgroundColor: '#141416' }}>
            {/* Preço */}
            <div className="p-8 text-center border-b border-[#C6A15B]/10" style={{ backgroundColor: '#0B0B0D' }}>
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-sm text-[#C6A15B]">R$</span>
                <span className="text-5xl font-bold text-[#C6A15B]">
                  {MATRICULA.preco.toFixed(2).replace('.', ',')}
                </span>
              </div>
              <p className="text-[#A7A29A]/50 text-sm mt-3 flex items-center justify-center gap-2">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Pagamento único • Acesso imediato
              </p>
            </div>

            {/* Benefícios */}
            <div className="p-8" style={{ backgroundColor: '#141416' }}>
              <h3 className="text-[#C6A15B] font-semibold mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gradient-to-br from-[#C6A15B] to-[#E8D5A3]" />
                O que está incluso:
              </h3>
              <ul className="space-y-4">
                {MATRICULA.beneficios.map((beneficio, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#C6A15B] to-[#C6A15B]/80 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                      <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-[#A7A29A]">{beneficio}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Botão */}
            <div className="p-8 pt-0" style={{ backgroundColor: '#141416' }}>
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
                    Iniciar Jornada
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Info de segurança */}
          <div className="mt-8 border border-[#C6A15B]/10 rounded-xl p-6" style={{ backgroundColor: '#141416' }}>
            <div className="flex flex-wrap items-center justify-center gap-8 text-[#A7A29A]/50 text-xs">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Pagamento Seguro</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#C6A15B]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z"/>
                </svg>
                <span>Stripe</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#C6A15B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                <span>Cartão de Crédito</span>
              </div>
            </div>
            <p className="mt-4 text-center text-[#A7A29A]/50 text-xs">
              Seus dados de pagamento são processados diretamente pela Stripe.
              <br />Nunca armazenamos informações do seu cartão.
            </p>
          </div>

          {/* Link para voltar */}
          <div className="mt-8 text-center">
            <Link href="/filiacao" className="text-[#C6A15B] hover:text-[#C6A15B]/80 transition-colors text-sm inline-flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Voltar para o formulário de filiação
            </Link>
          </div>
        </div>

      </Container>
    </div>
  )
}
