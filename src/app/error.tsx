'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Container, ButtonPrimary } from '@/components'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
      <Container size="narrow" className="text-center py-20">
        <div className="w-20 h-20 mx-auto mb-8 border-2 border-accent/50 rounded-full flex items-center justify-center">
          <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>

        <h1 className="text-3xl sm:text-4xl font-display text-accent mb-4">
          Algo deu errado
        </h1>
        
        <p className="text-text/70 mb-8 max-w-md mx-auto">
          Ocorreu um erro inesperado. Por favor, tente novamente ou retorne à página inicial.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <ButtonPrimary onClick={reset} variant="default">
            Tentar Novamente
          </ButtonPrimary>
          
          <Link href="/">
            <ButtonPrimary variant="outline">
              Voltar ao Início
            </ButtonPrimary>
          </Link>
        </div>
      </Container>
    </div>
  )
}
