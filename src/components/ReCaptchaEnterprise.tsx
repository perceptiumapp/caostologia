'use client'

/**
 * ReCaptcha Enterprise Component (Score-based / Invisible)
 * =========================================================
 * 
 * Componente para integração com Google reCAPTCHA Enterprise
 * Tipo: Score-based (invisível)
 * 
 * Uso:
 * <ReCaptchaEnterprise 
 *   action="FORM_SUBMIT" 
 *   onVerify={(token) => setRecaptchaToken(token)} 
 * />
 */

import { useEffect, useState, useCallback, useRef } from 'react'
import Script from 'next/script'

interface ReCaptchaEnterpriseProps {
  action: string
  onVerify: (token: string | null) => void
  onError?: () => void
  buttonText?: string
  useCheckbox?: boolean // Se true, usa checkbox ao invés de score-based
}

declare global {
  interface Window {
    grecaptcha?: {
      enterprise: {
        ready: (callback: () => void) => void
        execute: (siteKey: string, options: { action: string }) => Promise<string>
        render: (container: string | HTMLElement, options: {
          sitekey: string
          callback?: (token: string) => void
          'error-callback'?: () => void
          'expired-callback'?: () => void
          size?: 'normal' | 'compact' | 'invisible'
          theme?: 'light' | 'dark'
        }) => number
        reset: (widgetId: number) => void
      }
      render?: (container: string | HTMLElement, options: {
        sitekey: string
        callback?: (token: string) => void
        'error-callback'?: () => void
        'expired-callback'?: () => void
        size?: 'normal' | 'compact' | 'invisible'
        theme?: 'light' | 'dark'
      }) => number
    }
  }
}

export default function ReCaptchaEnterprise({ 
  action, 
  onVerify, 
  onError,
  buttonText = 'Verificar',
  useCheckbox = false // Por padrão usa score-based (invisível)
}: ReCaptchaEnterpriseProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)
  const [isVerified, setIsVerified] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [widgetId, setWidgetId] = useState<number | null>(null)
  const hasExecuted = useRef(false)
  const containerRef = useRef<HTMLDivElement>(null)
  
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY

  // Executar reCAPTCHA score-based (invisível)
  const executeRecaptcha = useCallback(async () => {
    if (!siteKey || !window.grecaptcha?.enterprise || hasExecuted.current) return

    setIsVerifying(true)
    setError(null)

    try {
      await new Promise<void>((resolve) => {
        window.grecaptcha!.enterprise.ready(resolve)
      })

      console.log('🔄 Executando reCAPTCHA Enterprise...')
      console.log('Site Key:', siteKey)
      console.log('Action:', action)
      
      // Executar com timeout para detectar erros silenciosos (como 401)
      const executePromise = window.grecaptcha!.enterprise.execute(siteKey, { action })
      
      const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => {
          reject(new Error('TIMEOUT_401: reCAPTCHA Enterprise não respondeu após 15s. Isso geralmente indica erro 401 - domínio não autorizado no Google Cloud Console.'))
        }, 15000)
      })
      
      const token = await Promise.race([executePromise, timeoutPromise])
      
      console.log('✅ reCAPTCHA Enterprise token obtained (score-based)')
      hasExecuted.current = true
      setIsVerified(true)
      onVerify(token)
    } catch (err: any) {
      console.error('❌ reCAPTCHA Enterprise error:', err)
      
      // Verificar tipo de erro
      const errorMessage = err?.message || err?.toString() || ''
      const is401Error = errorMessage.includes('401') || 
                        errorMessage.includes('TIMEOUT_401') ||
                        err?.status === 401 ||
                        errorMessage.includes('Unauthorized') ||
                        errorMessage.includes('authentication') ||
                        errorMessage.includes('domínio não autorizado')
      const isInvalidKey = errorMessage.includes('Invalid site key') || 
                          errorMessage.includes('not loaded in api.js') ||
                          errorMessage.includes('site key')
      
      if (is401Error || errorMessage.includes('TIMEOUT')) {
        setError('Erro 401: Domínio não autorizado no Google Cloud Console. O reCAPTCHA Enterprise não está respondendo, o que geralmente indica que o domínio precisa ser adicionado nas configurações.')
      } else if (isInvalidKey) {
        setError('Chave do site inválida ou não carregada. Verifique se: 1) A chave está correta no .env, 2) É uma chave Enterprise (não v2), 3) O tipo está configurado como "Checkbox" no Google Cloud Console, 4) O domínio está autorizado.')
      } else {
        setError(`Erro na verificação de segurança: ${errorMessage || 'Erro desconhecido'}`)
      }
      
      onVerify(null)
      onError?.()
    } finally {
      setIsVerifying(false)
    }
  }, [siteKey, action, onVerify, onError])

  // Renderizar checkbox (se useCheckbox = true)
  const renderCheckbox = useCallback(() => {
    if (!siteKey || !containerRef.current || widgetId !== null) return

    // Verificar se Enterprise tem render, senão usar grecaptcha padrão
    const grecaptcha = window.grecaptcha?.enterprise || window.grecaptcha
    
    if (!grecaptcha) {
      setError('reCAPTCHA não carregado. Recarregue a página.')
      return
    }

    try {
      // Enterprise pode ter render ou usar o padrão
      const renderMethod = grecaptcha.render || (grecaptcha as any).enterprise?.render
      
      if (!renderMethod) {
        // Se não tem render, usar execute (score-based)
        console.warn('⚠️ Enterprise não suporta checkbox, usando score-based')
        executeRecaptcha()
        return
      }

      const id = renderMethod(containerRef.current, {
        sitekey: siteKey,
        callback: (token: string) => {
          console.log('✅ reCAPTCHA Enterprise token obtained (checkbox)')
          setIsVerified(true)
          onVerify(token)
        },
        'error-callback': () => {
          console.error('❌ reCAPTCHA Enterprise checkbox error')
          setError('Erro ao carregar verificação. A chave pode ser inválida ou o domínio não está autorizado no Google Cloud Console. Verifique se a chave é Enterprise e está configurada como tipo "Checkbox".')
          onVerify(null)
          onError?.()
        },
        'expired-callback': () => {
          console.warn('⚠️ reCAPTCHA Enterprise token expired')
          setIsVerified(false)
          onVerify(null)
        },
        size: 'normal',
        theme: 'light',
      })
      
      setWidgetId(id)
      setIsLoaded(true)
    } catch (err: any) {
      console.error('❌ Erro ao renderizar reCAPTCHA Enterprise checkbox:', err)
      
      const errorMessage = err?.message || err?.toString() || ''
      const is401Error = err.message?.includes('401') || err.status === 401
      const isInvalidKey = errorMessage.includes('Invalid site key') || 
                          errorMessage.includes('not loaded in api.js') ||
                          errorMessage.includes('site key')
      
      // Se falhar, tentar score-based como fallback
      if (is401Error) {
        setError('Erro de autenticação. Verifique se o domínio está autorizado no Google Cloud Console e se a chave está correta.')
      } else if (isInvalidKey) {
        setError('Chave do site inválida. Verifique se a chave está correta e se é uma chave Enterprise (não v2). A chave deve estar configurada como tipo "Checkbox" no Google Cloud Console.')
      } else {
        setError('Erro ao carregar checkbox. Tentando método alternativo...')
        // Fallback para score-based
        setTimeout(() => {
          executeRecaptcha()
        }, 1000)
      }
      onError?.()
    }
  }, [siteKey, onVerify, onError, widgetId, executeRecaptcha])

  // Executar ou renderizar quando o script carrega
  useEffect(() => {
    if (isLoaded) {
      if (useCheckbox) {
        // Usar checkbox
        renderCheckbox()
      } else if (!hasExecuted.current) {
        // Usar score-based (invisível)
        executeRecaptcha()
      }
    }
  }, [isLoaded, useCheckbox, executeRecaptcha, renderCheckbox])

  // Detectar erros de requisições de rede
  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      const message = event.message || event.error?.message || ''
      if (message.includes('401') || message.includes('Unauthorized') || message.includes('enterprise/pat')) {
        setError('Erro 401 detectado: Domínio não autorizado no Google Cloud Console. Verifique as configurações.')
      } else if (message.includes('Invalid site key') || message.includes('not loaded in api.js')) {
        setError('Chave do site inválida detectada. Verifique se a chave está correta e se é uma chave Enterprise configurada como "Checkbox" no Google Cloud Console.')
      }
    }

    window.addEventListener('error', handleError)
    return () => window.removeEventListener('error', handleError)
  }, [])

  // Resetar quando o componente é remontado
  useEffect(() => {
    return () => {
      hasExecuted.current = false
    }
  }, [])

  if (!siteKey) {
    console.warn('⚠️ NEXT_PUBLIC_RECAPTCHA_SITE_KEY não configurada')
    return (
      <div className="flex justify-center my-4">
        <div className="p-4 bg-yellow-50 border border-yellow-300 rounded-lg text-yellow-700 text-sm">
          ⚠️ reCAPTCHA não configurado. Entre em contato com o administrador.
        </div>
      </div>
    )
  }

  if (error) {
    const is401Error = error.includes('401') || error.includes('autorizado') || error.includes('autenticação')
    
    return (
      <div className="flex flex-col items-center gap-3 my-4">
        <div className={`p-4 border rounded-lg text-sm max-w-lg ${
          is401Error 
            ? 'bg-red-50 border-red-300 text-red-700' 
            : 'bg-yellow-50 border-yellow-300 text-yellow-700'
        }`}>
          <div className="flex items-start gap-2 mb-2">
            <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div className="flex-1">
              <strong className="block mb-1">⚠️ {is401Error ? 'Erro de Autenticação (401)' : 'Erro'}</strong>
              <p className="mb-2">{error}</p>
              
              {is401Error && (
                <div className="bg-white p-3 rounded border border-red-200 text-xs text-left mt-2">
                  <p className="font-semibold mb-2 text-red-800">Como resolver o erro 401:</p>
                  <ol className="list-decimal list-inside space-y-1 text-gray-700">
                    <li>Acesse: <a href="https://console.cloud.google.com/security/recaptcha" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Google Cloud Console → reCAPTCHA</a></li>
                    <li>Selecione o projeto: <strong>caostologia</strong></li>
                    <li>Vá em <strong>Configurações</strong> → <strong>Domínios</strong></li>
                    <li>Adicione os domínios:
                      <ul className="list-disc list-inside ml-4 mt-1">
                        <li><code className="bg-gray-100 px-1 rounded">caostologia.com.br</code></li>
                        <li><code className="bg-gray-100 px-1 rounded">homolog.caostologia.com.br</code></li>
                        <li><code className="bg-gray-100 px-1 rounded">localhost</code> (para testes)</li>
                      </ul>
                    </li>
                    <li>Verifique se o tipo está como <strong>&quot;Checkbox&quot;</strong> (não apenas Score-based)</li>
                    <li>Salve as alterações e aguarde alguns minutos</li>
                  </ol>
                </div>
              )}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            hasExecuted.current = false
            setError(null)
            if (useCheckbox) {
              setWidgetId(null)
              renderCheckbox()
            } else {
              executeRecaptcha()
            }
          }}
          className="px-4 py-2 bg-gold-500 text-white rounded-lg hover:bg-gold-600 transition-colors text-sm"
        >
          Tentar novamente
        </button>
      </div>
    )
  }

  return (
    <>
      <Script
        src={`https://www.google.com/recaptcha/enterprise.js${useCheckbox ? '' : `?render=${siteKey}`}`}
        strategy="lazyOnload"
        onLoad={() => {
          console.log('✅ reCAPTCHA Enterprise script loaded')
          console.log('Site Key:', siteKey)
          console.log('Use Checkbox:', useCheckbox)
          setIsLoaded(true)
        }}
        onError={(e) => {
          console.error('❌ Failed to load reCAPTCHA Enterprise script:', e)
          setError('Falha ao carregar reCAPTCHA Enterprise. Verifique se o domínio está autorizado no Google Cloud Console e se a chave está correta.')
        }}
      />
      
      {useCheckbox ? (
        // Modo Checkbox
        <div className="flex flex-col items-center my-4">
          <div ref={containerRef} className="flex justify-center"></div>
          {error && (
            <div className="mt-3 p-3 bg-red-50 border border-red-300 rounded-lg text-red-700 text-sm max-w-md text-center">
              {error}
              <button
                type="button"
                onClick={() => {
                  setError(null)
                  if (widgetId !== null && window.grecaptcha?.enterprise) {
                    // Resetar widget
                    window.grecaptcha.enterprise.reset(widgetId)
                  }
                }}
                className="block mt-2 text-red-600 hover:text-red-800 underline text-xs"
              >
                Tentar novamente
              </button>
            </div>
          )}
          {isVerified && (
            <div className="mt-2 flex items-center gap-2 text-green-600 text-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Verificação concluída
            </div>
          )}
        </div>
      ) : (
        // Modo Score-based (invisível)
        <div className="flex justify-center my-4">
          {isVerifying ? (
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <div className="w-4 h-4 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
              Verificando...
            </div>
          ) : isVerified ? (
            <div className="flex items-center gap-2 text-green-600 text-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Verificação concluída
            </div>
          ) : !isLoaded ? (
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <div className="w-4 h-4 border-2 border-gray-300 border-t-transparent rounded-full animate-spin" />
              Carregando verificação...
            </div>
          ) : (
            <button
              type="button"
              onClick={executeRecaptcha}
              className="px-4 py-2 bg-gold-500 text-white rounded-lg hover:bg-gold-600 transition-colors text-sm"
            >
              {buttonText}
            </button>
          )}
        </div>
      )}
      {/* Badge do reCAPTCHA - escondido mas presente para compliance */}
      <div className="text-center text-xs text-gray-400 mt-2">
        Protegido por reCAPTCHA Enterprise
      </div>
    </>
  )
}
