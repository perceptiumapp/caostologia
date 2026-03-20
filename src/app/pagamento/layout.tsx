import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pagamento | Caostologia',
  description: 'Torne-se um membro da Ordem Caostologia e acesse todo o conhecimento hermético.',
}

export default function PagamentoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header minimalista */}
      <header className="py-4 border-b border-accent/20 bg-primary/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <a href="/" className="text-text/60 hover:text-accent transition-colors text-sm flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Voltar ao site
          </a>
          <div className="flex items-center gap-2 text-text/40 text-xs">
            <svg className="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Conexão Segura
          </div>
        </div>
      </header>

      {/* Conteúdo */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer minimalista */}
      <footer className="py-6 border-t border-accent/20 bg-primary">
        <div className="container mx-auto px-4 text-center text-text/40 text-xs">
          <p>© {new Date().getFullYear()} Caostologia. Todos os direitos reservados.</p>
          <p className="mt-2">
            Pagamento processado com segurança pela{' '}
            <a 
              href="https://stripe.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Stripe
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
