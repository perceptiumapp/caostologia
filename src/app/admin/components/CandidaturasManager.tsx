'use client'

import { useState, useEffect, useCallback } from 'react'
import { Container } from '@/components'
import CandidaturaViewer from '@/components/CandidaturaViewer'
import { calcularScore } from '@/lib/filiacao-scoring'
import type { CandidaturaCompleta } from '@/lib/filiacao-scoring'

interface CandidaturaComStatus extends CandidaturaCompleta {
  status?: 'pendente' | 'aprovado' | 'rejeitado'
}

export default function CandidaturasManager() {
  const [candidaturas, setCandidaturas] = useState<CandidaturaComStatus[]>([])
  const [candidaturaSelecionada, setCandidaturaSelecionada] = useState<CandidaturaComStatus | null>(null)
  const [filtroScore, setFiltroScore] = useState<'todas' | 'excelente' | 'bom' | 'regular' | 'atencao' | 'reprovado'>('todas')
  const [filtroStatus, setFiltroStatus] = useState<'todas' | 'pendente' | 'aprovado' | 'rejeitado'>('todas')
  const [processando, setProcessando] = useState<string | null>(null)
  const [mensagem, setMensagem] = useState<{ tipo: 'sucesso' | 'erro'; texto: string } | null>(null)
  const [carregando, setCarregando] = useState(true)

  // Função para carregar candidaturas da API
  const carregarCandidaturas = useCallback(async () => {
    try {
      const response = await fetch('/api/candidatura')
      const data = await response.json()

      if (data.success) {
        setCandidaturas(data.data)
      } else {
        console.error('Erro ao carregar candidaturas:', data.error)
      }
    } catch (error) {
      console.error('Erro de conexão:', error)
    } finally {
      setCarregando(false)
    }
  }, [])

  // Carregar candidaturas ao montar o componente
  useEffect(() => {
    carregarCandidaturas()
  }, [carregarCandidaturas])

  // Atualizar a cada 30 segundos
  useEffect(() => {
    const interval = setInterval(carregarCandidaturas, 30000)
    return () => clearInterval(interval)
  }, [carregarCandidaturas])

  const handleAprovar = async (id: string) => {
    const candidatura = candidaturas.find(c => c.candidaturaId === id)
    if (!candidatura) return

    const confirmar = confirm(
      `Aprovar entrevista de ${candidatura.dadosPessoais.nome} ${candidatura.dadosPessoais.ultimoNome}?\n\n` +
      `Um email de boas-vindas será enviado para:\n${candidatura.dadosPessoais.email}\n\n` +
      `O email incluirá o link para pagamento da matrícula.`
    )

    if (!confirmar) return

    setProcessando(id)
    setMensagem(null)

    try {
      const response = await fetch('/api/candidatura/aprovar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidaturaId: id,
          nome: candidatura.dadosPessoais.nome,
          email: candidatura.dadosPessoais.email,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        // Atualizar status no servidor
        await fetch('/api/candidatura', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            candidaturaId: id,
            status: 'aprovado',
          }),
        })

        // Atualizar status local
        setCandidaturas(prev => 
          prev.map(c => c.candidaturaId === id ? { ...c, status: 'aprovado' as const } : c)
        )
        setCandidaturaSelecionada(null)
        
        // Verificar status do email
        const emailEnviado = data.data?.emailEnviado
        const smtpConfigured = data.data?.smtpConfigured
        const emailError = data.data?.emailError

        if (emailEnviado) {
          setMensagem({
            tipo: 'sucesso',
            texto: `Entrevista aprovada! Email de boas-vindas enviado para ${candidatura.dadosPessoais.email}.`
          })
        } else if (!smtpConfigured) {
          setMensagem({
            tipo: 'sucesso',
            texto: `Entrevista aprovada! (SMTP não configurado - verifique as variáveis de ambiente)`
          })
        } else {
          setMensagem({
            tipo: 'erro',
            texto: `Entrevista aprovada, mas erro ao enviar email: ${emailError || 'Erro desconhecido'}`
          })
        }
      } else {
        setMensagem({
          tipo: 'erro',
          texto: data.error || 'Erro ao aprovar entrevista.'
        })
      }
    } catch (error) {
      console.error('Erro ao aprovar:', error)
      setMensagem({
        tipo: 'erro',
        texto: 'Erro de conexão. Tente novamente.'
      })
    } finally {
      setProcessando(null)
    }
  }

  const handleRejeitar = async (id: string) => {
    const candidatura = candidaturas.find(c => c.candidaturaId === id)
    if (!candidatura) return

    const confirmar = confirm(
      `Tem certeza que deseja REJEITAR a entrevista de:\n\n` +
      `${candidatura.dadosPessoais.nome} ${candidatura.dadosPessoais.ultimoNome}?\n\n` +
      `Esta ação não pode ser desfeita.`
    )

    if (!confirmar) return

    setProcessando(id)

    try {
      // Atualizar status no servidor
      await fetch('/api/candidatura', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidaturaId: id,
          status: 'rejeitado',
        }),
      })

      setCandidaturas(prev => 
        prev.map(c => c.candidaturaId === id ? { ...c, status: 'rejeitado' as const } : c)
      )
      setCandidaturaSelecionada(null)
      setMensagem({
        tipo: 'sucesso',
        texto: `Entrevista de ${candidatura.dadosPessoais.nome} foi rejeitada.`
      })
    } catch (error) {
      console.error('Erro ao rejeitar:', error)
      setMensagem({
        tipo: 'erro',
        texto: 'Erro ao rejeitar entrevista.'
      })
    } finally {
      setProcessando(null)
    }
  }

  // Calcular scores e filtrar
  const candidaturasComScore = candidaturas.map(c => ({
    ...c,
    score: calcularScore(c.respostas),
  }))

  // Filtrar por status
  const candidaturasPorStatus = filtroStatus === 'todas'
    ? candidaturasComScore
    : candidaturasComScore.filter(c => (c.status || 'pendente') === filtroStatus)

  // Filtrar por score/classificação
  const candidaturasFiltradas = filtroScore === 'todas'
    ? candidaturasPorStatus
    : candidaturasPorStatus.filter(c => c.score.classificacao === filtroScore)

  // Contagem por status para exibição
  const pendentes = candidaturasComScore.filter(c => !c.status || c.status === 'pendente')

  const getCorBadge = (classificacao: string): string => {
    switch (classificacao) {
      case 'excelente': return 'bg-green-900/20 text-green-400 border-green-500/30'
      case 'bom': return 'bg-blue-900/20 text-blue-400 border-blue-500/30'
      case 'regular': return 'bg-yellow-900/20 text-yellow-400 border-yellow-500/30'
      case 'atencao': return 'bg-orange-900/20 text-orange-400 border-orange-500/30'
      case 'reprovado': return 'bg-red-900/20 text-red-400 border-red-500/30'
      default: return 'bg-[#A7A29A]/10 text-[#A7A29A] border-[#A7A29A]/20'
    }
  }

  // Estatísticas por score (do filtro atual por status)
  const stats = {
    total: candidaturasPorStatus.length,
    excelente: candidaturasPorStatus.filter(c => c.score.classificacao === 'excelente').length,
    bom: candidaturasPorStatus.filter(c => c.score.classificacao === 'bom').length,
    regular: candidaturasPorStatus.filter(c => c.score.classificacao === 'regular').length,
    atencao: candidaturasPorStatus.filter(c => c.score.classificacao === 'atencao').length,
    reprovado: candidaturasPorStatus.filter(c => c.score.classificacao === 'reprovado').length,
  }

  // Estatísticas por status
  const statusStats = {
    total: candidaturasComScore.length,
    pendentes: pendentes.length,
    aprovados: candidaturas.filter(c => c.status === 'aprovado').length,
    rejeitados: candidaturas.filter(c => c.status === 'rejeitado').length,
  }

  // Mostrar tela de carregamento
  if (carregando) {
    return (
      <Container className="py-8">
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-12 h-12 border-4 border-[#C6A15B]/20 border-t-[#C6A15B] rounded-full animate-spin mb-4" />
          <p className="text-[#A7A29A]/50">Carregando entrevistas...</p>
        </div>
      </Container>
    )
  }

  return (
    <Container className="py-8">
      {/* Header com botão de atualizar */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-display text-[#C6A15B]">Entrevistas de Filiação</h2>
          <p className="text-[#A7A29A]/50 text-sm">Avalie e aprove os candidatos</p>
        </div>
        <button
          onClick={() => {
            setCarregando(true)
            carregarCandidaturas()
          }}
          className="flex items-center gap-2 px-4 py-2 bg-[#0B0B0D] border border-[#C6A15B]/20 rounded-lg text-[#C6A15B] hover:bg-[#C6A15B]/10 transition-colors text-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Atualizar
        </button>
      </div>

      {/* Mensagem de feedback */}
      {mensagem && (
        <div className={`mb-6 p-4 rounded-lg border ${
          mensagem.tipo === 'sucesso'
            ? 'bg-green-900/20 border-green-500/30 text-green-400'
            : 'bg-red-900/20 border-red-500/30 text-red-400'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {mensagem.tipo === 'sucesso' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              )}
              <span>{mensagem.texto}</span>
            </div>
            <button 
              onClick={() => setMensagem(null)}
              className="text-current hover:opacity-70"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Filtro por Status */}
      <div className="flex flex-wrap gap-2 mb-6">
        <span className="text-[#A7A29A]/50 text-sm py-2">Status:</span>
        <button
          onClick={() => setFiltroStatus('todas')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            filtroStatus === 'todas'
              ? 'bg-[#C6A15B] text-white shadow-md'
              : 'bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] text-[#A7A29A] hover:bg-[#C6A15B]/10 border border-[#C6A15B]/[0.15]'
          }`}
        >
          Todas ({statusStats.total})
        </button>
        <button
          onClick={() => setFiltroStatus('pendente')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            filtroStatus === 'pendente'
              ? 'bg-amber-500 text-white shadow-md'
              : 'bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] text-amber-400 hover:bg-amber-900/20 border border-amber-500/25'
          }`}
        >
          Pendentes ({statusStats.pendentes})
        </button>
        <button
          onClick={() => setFiltroStatus('aprovado')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            filtroStatus === 'aprovado'
              ? 'bg-green-500 text-white shadow-md'
              : 'bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] text-green-400 hover:bg-green-900/20 border border-green-500/25'
          }`}
        >
          Aprovados ({statusStats.aprovados})
        </button>
        <button
          onClick={() => setFiltroStatus('rejeitado')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            filtroStatus === 'rejeitado'
              ? 'bg-red-500 text-white shadow-md'
              : 'bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] text-red-400 hover:bg-red-900/20 border border-red-500/25'
          }`}
        >
          Rejeitados ({statusStats.rejeitados})
        </button>
      </div>

      {/* Estatísticas por Score */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
        <button
          onClick={() => setFiltroScore('todas')}
          className={`p-4 rounded-lg border transition-all shadow-sm ${
            filtroScore === 'todas'
              ? 'bg-[#C6A15B]/10 border-[#C6A15B]/40'
              : 'bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border-[#C6A15B]/[0.15] hover:border-[#C6A15B]/30'
          }`}
        >
          <p className="text-2xl font-bold text-[#C6A15B]">{stats.total}</p>
          <p className="text-xs text-[#A7A29A]/50">Total</p>
        </button>
        <button
          onClick={() => setFiltroScore('excelente')}
          className={`p-4 rounded-lg border transition-all shadow-sm ${
            filtroScore === 'excelente'
              ? 'bg-green-900/20 border-green-500/40'
              : 'bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border-[#C6A15B]/[0.15] hover:border-green-500/30'
          }`}
        >
          <p className="text-2xl font-bold text-green-400">{stats.excelente}</p>
          <p className="text-xs text-[#A7A29A]/50">Excelente</p>
        </button>
        <button
          onClick={() => setFiltroScore('bom')}
          className={`p-4 rounded-lg border transition-all shadow-sm ${
            filtroScore === 'bom'
              ? 'bg-blue-900/20 border-blue-500/40'
              : 'bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border-[#C6A15B]/[0.15] hover:border-blue-500/30'
          }`}
        >
          <p className="text-2xl font-bold text-blue-400">{stats.bom}</p>
          <p className="text-xs text-[#A7A29A]/50">Bom</p>
        </button>
        <button
          onClick={() => setFiltroScore('regular')}
          className={`p-4 rounded-lg border transition-all shadow-sm ${
            filtroScore === 'regular'
              ? 'bg-yellow-900/20 border-yellow-500/40'
              : 'bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border-[#C6A15B]/[0.15] hover:border-yellow-500/30'
          }`}
        >
          <p className="text-2xl font-bold text-yellow-400">{stats.regular}</p>
          <p className="text-xs text-[#A7A29A]/50">Regular</p>
        </button>
        <button
          onClick={() => setFiltroScore('atencao')}
          className={`p-4 rounded-lg border transition-all shadow-sm ${
            filtroScore === 'atencao'
              ? 'bg-orange-900/20 border-orange-500/40'
              : 'bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border-[#C6A15B]/[0.15] hover:border-orange-500/30'
          }`}
        >
          <p className="text-2xl font-bold text-orange-400">{stats.atencao}</p>
          <p className="text-xs text-[#A7A29A]/50">Atenção</p>
        </button>
        <button
          onClick={() => setFiltroScore('reprovado')}
          className={`p-4 rounded-lg border transition-all shadow-sm ${
            filtroScore === 'reprovado'
              ? 'bg-red-900/20 border-red-500/40'
              : 'bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border-[#C6A15B]/[0.15] hover:border-red-500/30'
          }`}
        >
          <p className="text-2xl font-bold text-red-400">{stats.reprovado}</p>
          <p className="text-xs text-[#A7A29A]/50">Reprovado</p>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lista de Entrevistas */}
        <div className="lg:col-span-1">
          <div className="bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border border-[#C6A15B]/[0.15] rounded-lg p-4 sticky top-32 shadow-sm">
            <h2 className="text-lg font-display text-[#C6A15B] mb-2">Entrevistas</h2>
            <p className="text-[#A7A29A]/50 text-xs mb-4">
              {candidaturasFiltradas.length} entrevista(s)
              {filtroStatus !== 'todas' && ` - ${filtroStatus}`}
              {filtroScore !== 'todas' && ` (${filtroScore})`}
            </p>

            <div className="space-y-3 max-h-[calc(100vh-320px)] overflow-y-auto pr-2">
              {candidaturasFiltradas.length === 0 ? (
                <div className="text-center py-8">
                  <svg className="w-12 h-12 text-[#C6A15B]/30 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-[#A7A29A]/50 text-sm">
                    {candidaturas.length === 0
                      ? 'Nenhuma entrevista recebida ainda.'
                      : 'Nenhuma entrevista pendente nesta classificação.'}
                  </p>
                  {candidaturas.length === 0 && (
                    <p className="text-[#A7A29A]/40 text-xs mt-2">
                      As entrevistas aparecerão aqui quando forem enviadas pelo formulário.
                    </p>
                  )}
                </div>
              ) : (
                candidaturasFiltradas.map((cand) => {
                  const statusAtual = cand.status || 'pendente'
                  const statusLabel = {
                    pendente: { text: 'Pendente', class: 'bg-amber-900/20 text-amber-400' },
                    aprovado: { text: 'Aprovado', class: 'bg-green-900/20 text-green-400' },
                    rejeitado: { text: 'Rejeitado', class: 'bg-red-900/20 text-red-400' },
                  }[statusAtual]

                  return (
                    <button
                      key={cand.candidaturaId}
                      onClick={() => setCandidaturaSelecionada(cand)}
                      className={`w-full text-left p-4 rounded-lg border transition-all ${
                        candidaturaSelecionada?.candidaturaId === cand.candidaturaId
                          ? 'bg-[#C6A15B]/10 border-[#C6A15B]/40 shadow-md'
                          : 'bg-[#0B0B0D] border-[#C6A15B]/10 hover:border-[#C6A15B]/30'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-[#F3EAD8] font-medium truncate">
                            {cand.dadosPessoais.nome} {cand.dadosPessoais.ultimoNome}
                          </p>
                          <p className="text-[#A7A29A]/50 text-xs mt-1 truncate">
                            {cand.dadosPessoais.email}
                          </p>
                        </div>
                        <span
                          className={`text-xs font-bold px-2 py-1 rounded border flex-shrink-0 ${getCorBadge(cand.score.classificacao)}`}
                        >
                          {cand.score.percentual}%
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-[#A7A29A]/40 text-xs">ID: {cand.candidaturaId}</p>
                        <span className={`text-xs px-2 py-0.5 rounded ${statusLabel.class}`}>
                          {statusLabel.text}
                        </span>
                      </div>
                    </button>
                  )
                })
              )}
            </div>
          </div>
        </div>

        {/* Visualização da Entrevista */}
        <div className="lg:col-span-2">
          {candidaturaSelecionada ? (
            <CandidaturaViewer
              candidatura={candidaturaSelecionada}
              onAprovar={handleAprovar}
              onRejeitar={handleRejeitar}
              status={candidaturaSelecionada.status || 'pendente'}
            />
          ) : (
            <div className="bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border border-[#C6A15B]/[0.15] rounded-lg p-12 text-center shadow-sm">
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
                Selecione uma Entrevista
              </h3>
              <p className="text-[#A7A29A]/50 text-sm max-w-md mx-auto">
                Clique em uma entrevista na lista ao lado para visualizar os detalhes, 
                ver o score de avaliação e gerar o PDF para o aprovador.
              </p>
            </div>
          )}
        </div>
      </div>
    </Container>
  )
}
