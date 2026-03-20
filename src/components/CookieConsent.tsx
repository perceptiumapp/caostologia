'use client'

/**
 * Cookie Consent Component (LGPD Compliant)
 * ==========================================
 * 
 * Banner de consentimento de cookies com opção de configurar preferências
 */

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface CookiePreferences {
  essential: boolean // Sempre true, não pode ser desativado
  performance: boolean
  functionality: boolean
  marketing: boolean
}

const COOKIE_CONSENT_KEY = 'caostologia_cookie_consent'
const COOKIE_PREFERENCES_KEY = 'caostologia_cookie_preferences'

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true,
    performance: true,
    functionality: true,
    marketing: false,
  })

  // Verificar se já tem consentimento salvo
  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY)
    if (!consent) {
      // Delay para não aparecer imediatamente
      const timer = setTimeout(() => {
        setShowBanner(true)
      }, 1000)
      return () => clearTimeout(timer)
    } else {
      // Carregar preferências salvas
      const savedPrefs = localStorage.getItem(COOKIE_PREFERENCES_KEY)
      if (savedPrefs) {
        setPreferences(JSON.parse(savedPrefs))
      }
    }
  }, [])

  const handleAcceptAll = () => {
    const allAccepted: CookiePreferences = {
      essential: true,
      performance: true,
      functionality: true,
      marketing: true,
    }
    saveConsent(allAccepted)
    setShowBanner(false)
    setShowModal(false)
  }

  const handleRejectAll = () => {
    const onlyEssential: CookiePreferences = {
      essential: true,
      performance: false,
      functionality: false,
      marketing: false,
    }
    saveConsent(onlyEssential)
    setShowBanner(false)
    setShowModal(false)
  }

  const handleSavePreferences = () => {
    saveConsent(preferences)
    setShowBanner(false)
    setShowModal(false)
  }

  const saveConsent = (prefs: CookiePreferences) => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'true')
    localStorage.setItem(COOKIE_PREFERENCES_KEY, JSON.stringify(prefs))
    setPreferences(prefs)
    
    // Disparar evento para outras partes do app
    window.dispatchEvent(new CustomEvent('cookieConsentUpdated', { detail: prefs }))
  }

  const togglePreference = (key: keyof CookiePreferences) => {
    if (key === 'essential') return // Não pode desativar essenciais
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  if (!showBanner && !showModal) return null

  return (
    <>
      {/* Banner Principal */}
      {showBanner && !showModal && (
        <div className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up">
          <div className="bg-gradient-to-r from-[#1A1A1A] to-[#2D2D2D] border-t-2 border-gold-500 shadow-2xl">
            <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
              <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
                {/* Ícone */}
                <div className="hidden md:flex items-center justify-center w-16 h-16 bg-gold-500/20 rounded-full flex-shrink-0">
                  <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>

                {/* Texto */}
                <div className="flex-1">
                  <h3 className="text-lg font-display text-gold-500 mb-2">
                    Sua Privacidade é Importante
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Utilizamos cookies para melhorar sua experiência de navegação, personalizar conteúdo e analisar nosso tráfego. 
                    Ao clicar em &ldquo;Aceitar Todos&rdquo;, você concorda com o uso de todos os cookies. 
                    Você pode personalizar suas preferências clicando em &ldquo;Configurar Cookies&rdquo;.
                    Saiba mais em nossa{' '}
                    <Link href="/politica-de-privacidade" className="text-gold-400 hover:text-gold-300 underline">
                      Política de Privacidade
                    </Link>.
                  </p>
                </div>

                {/* Botões */}
                <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                  <button
                    onClick={() => setShowModal(true)}
                    className="px-6 py-3 border border-gold-500 text-gold-500 rounded-lg hover:bg-gold-500/10 transition-colors text-sm font-medium"
                  >
                    Configurar Cookies
                  </button>
                  <button
                    onClick={handleRejectAll}
                    className="px-6 py-3 border border-gray-600 text-gray-400 rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium"
                  >
                    Recusar
                  </button>
                  <button
                    onClick={handleAcceptAll}
                    className="px-6 py-3 bg-gold-500 text-white rounded-lg hover:bg-gold-600 transition-colors text-sm font-medium"
                  >
                    Aceitar Todos
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Configuração */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#FAF8F5] rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#1A1A1A] to-[#2D2D2D] px-6 py-5 rounded-t-xl">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-display text-gold-500">
                  Configurações de Cookies
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <p className="text-gray-400 text-sm mt-2">
                Gerencie suas preferências de cookies. Você pode ativar ou desativar cada categoria abaixo.
              </p>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              {/* Cookies Essenciais */}
              <CookieCategory
                title="Cookies Essenciais"
                description="Esses cookies são necessários para o funcionamento básico do site. Eles permitem funcionalidades como navegação entre páginas e acesso a áreas seguras."
                enabled={preferences.essential}
                locked={true}
                onChange={() => {}}
              />

              {/* Cookies de Desempenho */}
              <CookieCategory
                title="Cookies de Desempenho"
                description="Esses cookies nos ajudam a entender como os visitantes interagem com o site, coletando informações anônimas para melhorar nossos serviços."
                enabled={preferences.performance}
                locked={false}
                onChange={() => togglePreference('performance')}
              />

              {/* Cookies de Funcionalidade */}
              <CookieCategory
                title="Cookies de Funcionalidade"
                description="Esses cookies permitem que o site lembre de suas escolhas (como idioma ou região) e forneça recursos personalizados."
                enabled={preferences.functionality}
                locked={false}
                onChange={() => togglePreference('functionality')}
              />

              {/* Cookies de Marketing */}
              <CookieCategory
                title="Cookies de Marketing"
                description="Esses cookies são usados para rastrear visitantes em sites e exibir anúncios relevantes. Também ajudam a medir a eficácia de campanhas publicitárias."
                enabled={preferences.marketing}
                locked={false}
                onChange={() => togglePreference('marketing')}
              />

              {/* Link para política */}
              <div className="pt-4 border-t border-gold-200">
                <p className="text-sm text-gray-600">
                  Para mais informações sobre como tratamos seus dados, consulte nossa{' '}
                  <Link href="/politica-de-privacidade" className="text-gold-600 hover:text-gold-700 underline">
                    Política de Privacidade
                  </Link>.
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-100 px-6 py-4 rounded-b-xl flex flex-col sm:flex-row gap-3 justify-end">
              <button
                onClick={handleRejectAll}
                className="px-6 py-2.5 border border-gray-400 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
              >
                Recusar Todos
              </button>
              <button
                onClick={handleSavePreferences}
                className="px-6 py-2.5 bg-gold-500 text-white rounded-lg hover:bg-gold-600 transition-colors text-sm font-medium"
              >
                Salvar Preferências
              </button>
              <button
                onClick={handleAcceptAll}
                className="px-6 py-2.5 bg-[#1A1A1A] text-white rounded-lg hover:bg-[#2D2D2D] transition-colors text-sm font-medium"
              >
                Aceitar Todos
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.4s ease-out;
        }
      `}</style>
    </>
  )
}

// Cookie Category Component
function CookieCategory({
  title,
  description,
  enabled,
  locked,
  onChange,
}: {
  title: string
  description: string
  enabled: boolean
  locked: boolean
  onChange: () => void
}) {
  return (
    <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gold-200">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <h3 className="font-display text-gray-800">{title}</h3>
          {locked && (
            <span className="text-xs bg-gold-100 text-gold-700 px-2 py-0.5 rounded">
              Obrigatório
            </span>
          )}
        </div>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
      <div className="flex-shrink-0">
        <button
          onClick={onChange}
          disabled={locked}
          className={`relative w-14 h-8 rounded-full transition-colors ${
            enabled 
              ? 'bg-gold-500' 
              : 'bg-gray-300'
          } ${locked ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
        >
          <span
            className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow transition-transform ${
              enabled ? 'translate-x-6' : 'translate-x-0'
            }`}
          />
        </button>
      </div>
    </div>
  )
}

// Hook para verificar preferências de cookies
export function useCookiePreferences(): CookiePreferences | null {
  const [preferences, setPreferences] = useState<CookiePreferences | null>(null)

  useEffect(() => {
    const savedPrefs = localStorage.getItem(COOKIE_PREFERENCES_KEY)
    if (savedPrefs) {
      setPreferences(JSON.parse(savedPrefs))
    }

    const handleUpdate = (e: CustomEvent<CookiePreferences>) => {
      setPreferences(e.detail)
    }

    window.addEventListener('cookieConsentUpdated', handleUpdate as EventListener)
    return () => {
      window.removeEventListener('cookieConsentUpdated', handleUpdate as EventListener)
    }
  }, [])

  return preferences
}
