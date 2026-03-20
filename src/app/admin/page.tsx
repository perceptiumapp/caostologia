'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Container } from '@/components'
import AdminLogin from './components/AdminLogin'
import ImageManager from './components/ImageManager'
import CandidaturasManager from './components/CandidaturasManager'
import FundadorImageManager from './components/FundadorImageManager'
import VideosManager from './components/VideosManager'

type AdminTab = 'imagens' | 'candidaturas' | 'fundador' | 'videos'

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [activeTab, setActiveTab] = useState<AdminTab>('imagens')

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />
  }

  const tabs = [
    {
      id: 'imagens' as AdminTab,
      label: 'Imagens',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      description: 'Gerenciar imagens do site',
    },
    {
      id: 'candidaturas' as AdminTab,
      label: 'Entrevistas',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      description: 'Avaliar entrevistas de filiação',
    },
    {
      id: 'fundador' as AdminTab,
      label: 'O Fundador',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      description: 'Gerenciar imagens da página do Fundador',
    },
    {
      id: 'videos' as AdminTab,
      label: 'Videos',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      description: 'Gerenciar videos e palestras gratuitas',
    },
  ]

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0B0B0D' }}>
      {/* Header */}
      <div className="backdrop-blur-sm border-b border-[#C6A15B]/10 sticky top-0 z-50 shadow-sm" style={{ backgroundColor: 'rgba(20, 20, 22, 0.9)' }}>
        <Container>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <Image
                src="/images/shared/logo.png"
                alt="Caostologia"
                width={180}
                height={45}
                className="h-10 w-auto brightness-75 contrast-125"
                priority
              />
              <div className="border-l border-[#C6A15B]/20 pl-4">
                <h1 className="text-lg font-display text-[#C6A15B]">Painel Administrativo</h1>
                <p className="text-[#A7A29A]/50 text-xs">
                  {tabs.find(t => t.id === activeTab)?.description}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="px-4 py-2 text-sm text-[#A7A29A]/70 hover:text-[#C6A15B] hover:bg-[#C6A15B]/10 rounded-lg transition-colors"
            >
              Sair
            </button>
          </div>

          {/* Tabs de navegação */}
          <div className="flex gap-1 -mb-px">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all border-b-2 ${
                  activeTab === tab.id
                    ? 'text-[#C6A15B] border-[#C6A15B] bg-[#C6A15B]/10'
                    : 'text-[#A7A29A]/50 border-transparent hover:text-[#F3EAD8] hover:bg-[#C6A15B]/5'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </Container>
      </div>

      {/* Conteúdo */}
      {activeTab === 'imagens' && <ImageManager />}
      {activeTab === 'candidaturas' && <CandidaturasManager />}
      {activeTab === 'fundador' && <FundadorImageManager />}
      {activeTab === 'videos' && <VideosManager />}
    </div>
  )
}
