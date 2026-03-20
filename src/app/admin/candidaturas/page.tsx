'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Container, ButtonPrimary } from '@/components'
import CandidaturaViewer from '@/components/CandidaturaViewer'
import type { CandidaturaCompleta } from '@/lib/filiacao-scoring'

// Dados de exemplo para demonstração
const CANDIDATURAS_EXEMPLO: CandidaturaCompleta[] = [
  {
    candidaturaId: 'CAND-2024-001',
    dataEnvio: '2024-01-15T10:30:00',
    dadosPessoais: {
      nome: 'João',
      ultimoNome: 'Silva Santos',
      email: 'joao.silva@email.com',
      telefone: '(11) 99999-8888',
      cpf: '123.456.789-00',
      dataNascimento: '1985-06-15',
      cidadeIniciacao: 'sao_paulo',
      endereco: 'Rua das Flores, 123',
      complemento: 'Apto 45',
      cidade: 'São Paulo',
      estado: 'SP',
      cep: '01234-567',
    },
    respostas: {
      dependentesMenores: 'nao',
      ordemTradicional: 'sim',
      ordemTradicionalQuais: 'Maçonaria',
      disposicaoEstudar: 'totalmente',
      proponhoPraticar: 'sim',
      acreditaDeus: 'sim',
      respeitaDiversidade: 'sim',
      respeitaLeis: 'sim',
      comprometoEstatutos: 'sim',
      compreendoConhecimento: 'sim',
      entendimentoTaxa: 'sim',
      reacaoDesafios: 'persisto',
      valorizaJornada: 'autoconhecimento',
      lidaInformacoes: 'pesquiso',
      qualidadesIdentifica: 'determinacao',
    },
  },
  {
    candidaturaId: 'CAND-2024-002',
    dataEnvio: '2024-01-16T14:20:00',
    dadosPessoais: {
      nome: 'Maria',
      ultimoNome: 'Oliveira',
      email: 'maria.oliveira@email.com',
      telefone: '(21) 98888-7777',
      cpf: '987.654.321-00',
      dataNascimento: '1990-03-22',
      cidadeIniciacao: 'brasilia',
      endereco: 'Av. Brasil, 456',
      cidade: 'Rio de Janeiro',
      estado: 'RJ',
      cep: '20000-000',
    },
    respostas: {
      dependentesMenores: 'sim',
      ordemTradicional: 'nao',
      disposicaoEstudar: 'parcialmente',
      proponhoPraticar: 'parcialmente',
      acreditaDeus: 'parcialmente',
      respeitaDiversidade: 'sim',
      respeitaLeis: 'sim',
      comprometoEstatutos: 'parcialmente',
      compreendoConhecimento: 'parcialmente',
      entendimentoTaxa: 'parcialmente',
      reacaoDesafios: 'analiso',
      valorizaJornada: 'conexao',
      lidaInformacoes: 'aceito',
      qualidadesIdentifica: 'paciencia',
    },
  },
  {
    candidaturaId: 'CAND-2024-003',
    dataEnvio: '2024-01-17T09:15:00',
    dadosPessoais: {
      nome: 'Carlos',
      ultimoNome: 'Ferreira Lima',
      email: 'carlos.lima@email.com',
      telefone: '(31) 97777-6666',
      cpf: '111.222.333-44',
      dataNascimento: '1978-11-08',
      cidadeIniciacao: 'goiania',
      endereco: 'Rua Minas Gerais, 789',
      cidade: 'Belo Horizonte',
      estado: 'MG',
      cep: '30000-000',
    },
    respostas: {
      dependentesMenores: 'nao',
      ordemTradicional: 'nao',
      disposicaoEstudar: 'nao',
      proponhoPraticar: 'nao',
      acreditaDeus: 'nao',
      respeitaDiversidade: 'parcialmente',
      respeitaLeis: 'parcialmente',
      comprometoEstatutos: 'nao',
      compreendoConhecimento: 'nao',
      entendimentoTaxa: 'sim',
      reacaoDesafios: 'evito',
      valorizaJornada: 'tradicao',
      lidaInformacoes: 'resistencio',
      qualidadesIdentifica: 'criatividade',
    },
  },
]

export default function CandidaturasPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [candidaturas] = useState<CandidaturaCompleta[]>(CANDIDATURAS_EXEMPLO)
  const [candidaturaSelecionada, setCandidaturaSelecionada] = useState<CandidaturaCompleta | null>(null)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Verificar credenciais via API
    fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin', senha: password })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setIsAuthenticated(true)
          setError('')
          localStorage.setItem('adminPassword', password)
        } else {
          setError('Senha incorreta')
        }
      })
      .catch(() => setError('Erro ao verificar senha'))
  }

  const handleAprovar = (id: string) => {
    alert(`Candidatura ${id} aprovada!`)
    // TODO: Implementar lógica de aprovação
  }

  const handleRejeitar = (id: string) => {
    if (confirm(`Tem certeza que deseja rejeitar a candidatura ${id}?`)) {
      alert(`Candidatura ${id} rejeitada.`)
      // TODO: Implementar lógica de rejeição
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: '#0B0B0D' }}>
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Image
              src="/images/shared/logo.png"
              alt="Caostologia"
              width={200}
              height={50}
              className="h-12 w-auto mx-auto mb-4 brightness-75 contrast-125"
            />
            <h1 className="text-2xl font-display text-[#C6A15B]">Gestão de Candidaturas</h1>
            <p className="text-[#A7A29A]/50 text-sm mt-2">Acesso restrito a administradores</p>
          </div>

          <form onSubmit={handleLogin} className="border border-[#C6A15B]/10 rounded-lg p-6 shadow-sm" style={{ backgroundColor: '#141416' }}>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-[#A7A29A] mb-2">Senha de Acesso</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-[#C6A15B]/20 text-[#F3EAD8] focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/40 placeholder:text-[#A7A29A]/30"
                style={{ backgroundColor: '#0B0B0D' }}
                placeholder="Digite a senha"
              />
              {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
            </div>
            <ButtonPrimary type="submit" variant="default" className="w-full">
              Entrar
            </ButtonPrimary>
          </form>
        </div>
      </div>
    )
  }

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
              />
              <div className="border-l border-[#C6A15B]/20 pl-4">
                <h1 className="text-lg font-display text-[#C6A15B]">Gestão de Candidaturas</h1>
                <p className="text-[#A7A29A]/50 text-xs">Avaliação e aprovação de filiações</p>
              </div>
            </div>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="px-4 py-2 text-sm text-[#A7A29A]/70 hover:text-[#C6A15B] hover:bg-[#C6A15B]/10 rounded-lg transition-colors"
            >
              Sair
            </button>
          </div>
        </Container>
      </div>

      <Container className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lista de Candidaturas */}
          <div className="lg:col-span-1">
            <div className="border border-[#C6A15B]/10 rounded-lg p-4 sticky top-24 shadow-sm" style={{ backgroundColor: '#141416' }}>
              <h2 className="text-lg font-display text-[#C6A15B] mb-4">Candidaturas Pendentes</h2>
              <p className="text-[#A7A29A]/50 text-xs mb-4">
                {candidaturas.length} candidatura(s) aguardando avaliação
              </p>

              <div className="space-y-3">
                {candidaturas.map((cand) => (
                  <button
                    key={cand.candidaturaId}
                    onClick={() => setCandidaturaSelecionada(cand)}
                    className={`w-full text-left p-4 rounded-lg border transition-all ${
                      candidaturaSelecionada?.candidaturaId === cand.candidaturaId
                        ? 'bg-[#C6A15B]/10 border-[#C6A15B]/40 shadow-md'
                        : 'border-[#C6A15B]/10 hover:border-[#C6A15B]/30'
                    }`}
                    style={{ backgroundColor: candidaturaSelecionada?.candidaturaId === cand.candidaturaId ? undefined : '#0B0B0D' }}
                  >
                    <p className="text-[#F3EAD8] font-medium">
                      {cand.dadosPessoais.nome} {cand.dadosPessoais.ultimoNome}
                    </p>
                    <p className="text-[#A7A29A]/50 text-xs mt-1">{cand.dadosPessoais.email}</p>
                    <p className="text-[#A7A29A]/30 text-xs mt-1">ID: {cand.candidaturaId}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Visualização da Candidatura */}
          <div className="lg:col-span-2">
            {candidaturaSelecionada ? (
              <CandidaturaViewer
                candidatura={candidaturaSelecionada}
                onAprovar={handleAprovar}
                onRejeitar={handleRejeitar}
              />
            ) : (
              <div className="border border-[#C6A15B]/10 rounded-lg p-12 text-center shadow-sm" style={{ backgroundColor: '#141416' }}>
                <svg
                  className="w-16 h-16 text-[#C6A15B]/30 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <h3 className="text-xl font-display text-[#C6A15B] mb-2">
                  Selecione uma Candidatura
                </h3>
                <p className="text-[#A7A29A]/50 text-sm">
                  Clique em uma candidatura na lista ao lado para visualizar os detalhes e gerar o
                  PDF de avaliação.
                </p>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  )
}
