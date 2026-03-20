'use client'

/**
 * ReCaptcha Component
 * ===================
 * 
 * Componente para integração com Google reCAPTCHA v2 (Checkbox)
 * 
 * Uso:
 * <ReCaptcha onVerify={(token) => setRecaptchaToken(token)} />
 */

import ReCAPTCHA from 'react-google-recaptcha'
import { useRef, useCallback, useState, useEffect } from 'react'
import Script from 'next/script'

interface ReCaptchaProps {
  onVerify: (token: string | null) => void
  onExpire?: () => void
  onError?: () => void
}

export default function ReCaptcha({ onVerify, onExpire, onError }: ReCaptchaProps) {
  const recaptchaRef = useRef<ReCAPTCHA>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [renderError, setRenderError] = useState<string | null>(null)
  
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY

  const handleChange = useCallback((token: string | null) => {
    if (token) {
      setError(null)
      setRenderError(null)
      onVerify(token)
    } else {
      onVerify(null)
    }
  }, [onVerify])

  const handleExpired = useCallback(() => {
    setError('A verificação expirou. Por favor, marque novamente.')
    onVerify(null)
    onExpire?.()
  }, [onVerify, onExpire])

  const handleError = useCallback(() => {
    // Verificar se é erro de chave Enterprise (401)
    const checkEnterpriseError = () => {
      // Verificar se há requisições falhando para Enterprise
      if (window.grecaptcha?.enterprise) {
        setRenderError('A chave configurada é do tipo Enterprise e não funciona com reCAPTCHA v2. É necessário criar uma chave reCAPTCHA v2 (Checkbox) separada.')
        return true
      }
      return false
    }
    
    if (!checkEnterpriseError()) {
      setError('Erro ao carregar reCAPTCHA. Por favor, recarregue a página.')
    }
    onVerify(null)
    onError?.()
  }, [onVerify, onError])

  // Verificar se a chave é Enterprise (não funciona com v2)
  useEffect(() => {
    if (!siteKey) return
    
    // Chaves Enterprise geralmente têm padrão específico ou são detectadas pelo erro 401
    // Vamos verificar após tentar renderizar
    const checkWidget = setTimeout(() => {
      const widget = document.querySelector('.g-recaptcha')
      const iframe = widget?.querySelector('iframe')
      
      // Se não há widget renderizado após 3 segundos, pode ser chave errada
      if (!widget || !iframe) {
        // Verificar se há erro de Enterprise no console ou na página
        const errorElements = document.querySelectorAll('[class*="error"], [id*="error"]')
        const hasEnterpriseError = Array.from(errorElements).some(el => 
          el.textContent?.toLowerCase().includes('enterprise') ||
          el.textContent?.toLowerCase().includes('401')
        )
        
        if (hasEnterpriseError || window.grecaptcha?.enterprise) {
          setRenderError('A chave configurada é do tipo Enterprise. É necessário criar uma chave reCAPTCHA v2 (Checkbox) separada no Google reCAPTCHA Admin.')
        }
      }
    }, 3000)
    
    return () => clearTimeout(checkWidget)
  }, [siteKey])
  
  // Verificar quando o script carregar
  useEffect(() => {
    if (isLoaded && window.grecaptcha) {
      // Se detectar Enterprise, mostrar erro
      if (window.grecaptcha.enterprise && !window.grecaptcha.render) {
        setRenderError('A chave configurada é do tipo Enterprise. É necessário criar uma chave reCAPTCHA v2 (Checkbox) separada.')
      }
    }
  }, [isLoaded])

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

  // Se houver erro de renderização (chave errada)
  if (renderError) {
    return (
      <div className="flex flex-col items-center my-4">
        <div className="p-4 bg-red-50 border-2 border-red-300 rounded-lg text-red-700 text-sm max-w-lg">
          <div className="flex items-center justify-center gap-2 mb-3">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <strong className="text-base">⚠️ Chave reCAPTCHA Incorreta</strong>
          </div>
          
          <div className="bg-white p-4 rounded border border-red-200 mb-3">
            <p className="font-semibold mb-2 text-red-800">Problema Detectado:</p>
            <p className="text-sm text-gray-700 mb-3">{renderError}</p>
            
            <p className="font-semibold mb-2 text-red-800">Solução:</p>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
              <li>
                Acesse: <a href="https://www.google.com/recaptcha/admin/create" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-semibold">google.com/recaptcha/admin/create</a>
              </li>
              <li>
                Escolha: <strong className="text-red-700">reCAPTCHA v2</strong> → <strong className="text-red-700">&quot;Não sou um robô&quot; (Checkbox)</strong>
              </li>
              <li>Adicione os domínios: <code className="bg-gray-100 px-1 rounded">caostologia.com.br</code> e <code className="bg-gray-100 px-1 rounded">homolog.caostologia.com.br</code></li>
              <li>Copie a <strong>Site Key</strong> e <strong>Secret Key</strong></li>
              <li>
                Configure no arquivo <code className="bg-gray-100 px-1 rounded">.env</code> do servidor:
                <pre className="bg-gray-50 p-2 rounded mt-1 text-xs overflow-x-auto">
{`NEXT_PUBLIC_RECAPTCHA_SITE_KEY=sua_site_key_v2
RECAPTCHA_SECRET_KEY=sua_secret_key_v2`}
                </pre>
              </li>
              <li>Reinicie o servidor após configurar</li>
            </ol>
          </div>
          
          <p className="text-xs text-gray-600 text-center">
            <strong>Nota:</strong> A chave Enterprise atual não funciona com checkbox. É necessário criar uma chave v2 separada.
          </p>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Carregar script v2 explicitamente (não Enterprise) */}
      <Script
        src="https://www.google.com/recaptcha/api.js?render=explicit&hl=pt-BR"
        strategy="lazyOnload"
        onLoad={() => {
          console.log('✅ reCAPTCHA v2 script loaded')
          setIsLoaded(true)
        }}
        onError={() => {
          console.error('❌ Failed to load reCAPTCHA v2 script')
          setError('Falha ao carregar verificação de segurança')
        }}
      />
      
      <div className="flex flex-col items-center my-4">
        {error && (
          <div className="mb-3 p-3 bg-red-50 border border-red-300 rounded-lg text-red-700 text-sm max-w-md text-center">
            {error}
            <button
              type="button"
              onClick={() => {
                setError(null)
                recaptchaRef.current?.reset()
              }}
              className="block mt-2 text-red-600 hover:text-red-800 underline text-xs"
            >
              Tentar novamente
            </button>
          </div>
        )}
        
        <div className="flex justify-center" id="recaptcha-container">
          {isLoaded && siteKey && (
            <ReCAPTCHA
              ref={recaptchaRef}
              sitekey={siteKey}
              onChange={handleChange}
              onExpired={handleExpired}
              onErrored={handleError}
              theme="light"
              size="normal"
              hl="pt-BR"
            />
          )}
        </div>
        
        {!isLoaded && !error && !renderError && (
          <p className="mt-2 text-xs text-gray-500 text-center">
            Carregando verificação de segurança...
          </p>
        )}
        
        <p className="mt-2 text-xs text-gray-400 text-center">
          Protegido por reCAPTCHA v2
        </p>
      </div>
    </>
  )
}

/**
 * Hook para resetar o reCAPTCHA programaticamente
 */
export function useReCaptchaReset(ref: React.RefObject<ReCAPTCHA | null>) {
  return useCallback(() => {
    ref.current?.reset()
  }, [ref])
}
