'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="pt-BR">
      <body style={{ 
        backgroundColor: '#0a0a0f', 
        color: '#f5f5f5', 
        fontFamily: 'system-ui, sans-serif',
        margin: 0,
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{
            width: '80px',
            height: '80px',
            margin: '0 auto 2rem',
            border: '2px solid #c9a227',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <svg 
              width="40" 
              height="40" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="#c9a227" 
              strokeWidth="1.5"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
              />
            </svg>
          </div>

          <h1 style={{ 
            color: '#c9a227', 
            fontSize: '2rem', 
            marginBottom: '1rem',
            fontWeight: 'normal'
          }}>
            Erro Crítico
          </h1>
          
          <p style={{ 
            color: 'rgba(245, 245, 245, 0.7)', 
            marginBottom: '2rem',
            maxWidth: '400px',
            margin: '0 auto 2rem'
          }}>
            Ocorreu um erro crítico na aplicação. Por favor, tente recarregar a página.
          </p>

          <button
            onClick={reset}
            style={{
              backgroundColor: '#c9a227',
              color: '#0a0a0f',
              border: 'none',
              padding: '0.75rem 2rem',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: 'bold'
            }}
          >
            Tentar Novamente
          </button>
        </div>
      </body>
    </html>
  )
}
