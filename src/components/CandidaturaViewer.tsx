'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ButtonPrimary } from '@/components'
import {
  CandidaturaCompleta,
  calcularScore,
  getTextoClassificacao,
  formatarData,
  mascararCPF,
  PERGUNTAS_FILIACAO,
  ResultadoScore,
} from '@/lib/filiacao-scoring'
import { downloadPDFCandidatura, carregarLogoBase64 } from '@/lib/pdf-generator'
import { downloadCertificado } from '@/lib/certificate-generator'

interface CandidaturaViewerProps {
  candidatura: CandidaturaCompleta
  onAprovar?: (id: string) => void
  onRejeitar?: (id: string) => void
  status?: 'pendente' | 'aprovado' | 'rejeitado'
}

// Função para formatar como conheceu
const formatarComoConheceu = (como: string, indicadoPor?: string): string => {
  const opcoes: Record<string, string> = {
    'facebook': 'Facebook',
    'instagram': 'Instagram',
    'youtube': 'YouTube',
    'google': 'Google (pesquisa)',
    'indicacao': `Indicação de membro${indicadoPor ? `: ${indicadoPor}` : ''}`,
    'outro': 'Outro'
  }
  return opcoes[como] || como
}

export default function CandidaturaViewer({
  candidatura,
  onAprovar,
  onRejeitar,
  status = 'pendente',
}: CandidaturaViewerProps) {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false)
  const [isDownloadingCertificado, setIsDownloadingCertificado] = useState(false)
  const [isSendingCertificado, setIsSendingCertificado] = useState(false)
  const [certificadoMessage, setCertificadoMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [resultado] = useState<ResultadoScore>(() => calcularScore(candidatura.respostas))

  const handleDownloadPDF = async () => {
    setIsGeneratingPDF(true)
    try {
      const logoBase64 = await carregarLogoBase64()
      await downloadPDFCandidatura(candidatura, logoBase64)
    } catch (error) {
      console.error('Erro ao gerar PDF:', error)
      alert('Erro ao gerar PDF. Tente novamente.')
    } finally {
      setIsGeneratingPDF(false)
    }
  }

  const handleDownloadCertificado = async () => {
    setIsDownloadingCertificado(true)
    try {
      const logoBase64 = await carregarLogoBase64()
      await downloadCertificado({
        nome: candidatura.dadosPessoais.nome,
        ultimoNome: candidatura.dadosPessoais.ultimoNome,
        email: candidatura.dadosPessoais.email,
        cpf: candidatura.dadosPessoais.cpf,
        dataAprovacao: new Date().toISOString(),
        cidadeIniciacao: candidatura.respostas?.cidadeIniciacao,
        candidaturaId: candidatura.candidaturaId || '',
      }, logoBase64)
    } catch (error) {
      console.error('Erro ao gerar certificado:', error)
      alert('Erro ao gerar certificado. Tente novamente.')
    } finally {
      setIsDownloadingCertificado(false)
    }
  }

  const handleEnviarCertificado = async () => {
    setIsSendingCertificado(true)
    setCertificadoMessage(null)
    try {
      const adminPassword = localStorage.getItem('adminPassword') || ''

      const response = await fetch('/api/candidatura/certificado', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminPassword}`,
        },
        body: JSON.stringify({
          candidaturaId: candidatura.candidaturaId,
          nome: candidatura.dadosPessoais.nome,
          ultimoNome: candidatura.dadosPessoais.ultimoNome,
          email: candidatura.dadosPessoais.email,
          cpf: candidatura.dadosPessoais.cpf,
          dataAprovacao: new Date().toISOString(),
          cidadeIniciacao: candidatura.respostas?.cidadeIniciacao,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setCertificadoMessage({ type: 'success', text: `Certificado enviado para ${candidatura.dadosPessoais.email}` })
      } else {
        setCertificadoMessage({ type: 'error', text: result.error || 'Erro ao enviar certificado' })
      }
    } catch (error) {
      console.error('Erro ao enviar certificado:', error)
      setCertificadoMessage({ type: 'error', text: 'Erro ao enviar certificado' })
    } finally {
      setIsSendingCertificado(false)
    }
  }

  const getCorScore = (percentual: number): string => {
    if (percentual >= 85) return 'text-green-400'
    if (percentual >= 70) return 'text-blue-400'
    if (percentual >= 55) return 'text-yellow-400'
    if (percentual >= 40) return 'text-orange-400'
    return 'text-red-400'
  }

  const getBgScore = (percentual: number): string => {
    if (percentual >= 85) return 'bg-green-900/20 border-green-500/30'
    if (percentual >= 70) return 'bg-blue-900/20 border-blue-500/30'
    if (percentual >= 55) return 'bg-yellow-900/20 border-yellow-500/30'
    if (percentual >= 40) return 'bg-orange-900/20 border-orange-500/30'
    return 'bg-red-900/20 border-red-500/30'
  }

  // Agrupar perguntas por categoria
  const categorias = {
    compromisso: { titulo: 'Compromisso com a Ordem', items: [] as typeof resultado.detalhes },
    valores: { titulo: 'Valores e Crenças', items: [] as typeof resultado.detalhes },
    perfil: { titulo: 'Perfil Comportamental', items: [] as typeof resultado.detalhes },
    dados_pessoais: { titulo: 'Informações Adicionais', items: [] as typeof resultado.detalhes },
  }

  for (const detalhe of resultado.detalhes) {
    const perguntaConfig = PERGUNTAS_FILIACAO.find(p => p.id === detalhe.perguntaId)
    if (perguntaConfig) {
      categorias[perguntaConfig.categoria as keyof typeof categorias].items.push(detalhe)
    }
  }

  return (
    <div className="bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border border-[#C6A15B]/[0.15] rounded-lg overflow-hidden shadow-sm">
      {/* Header com Score */}
      <div className="p-6 border-b border-[#C6A15B]/10" style={{ backgroundColor: '#0B0B0D' }}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-display text-[#C6A15B]">
              {candidatura.dadosPessoais.nome} {candidatura.dadosPessoais.ultimoNome}
            </h2>
            <p className="text-[#A7A29A]/70 text-sm mt-1">
              {candidatura.dadosPessoais.email} | {candidatura.dadosPessoais.telefone}
            </p>
            {candidatura.candidaturaId && (
              <p className="text-[#A7A29A]/40 text-xs mt-1">ID: {candidatura.candidaturaId}</p>
            )}
          </div>

          {/* Score Badge */}
          <div className={`p-4 rounded-lg border ${getBgScore(resultado.percentual)}`}>
            <div className="text-center">
              <span className={`text-4xl font-bold ${getCorScore(resultado.percentual)}`}>
                {resultado.percentual}%
              </span>
              <p className={`text-sm font-semibold mt-1 ${getCorScore(resultado.percentual)}`}>
                {resultado.classificacao.toUpperCase()}
              </p>
            </div>
          </div>
        </div>

        {/* Barra de progresso */}
        <div className="mt-4">
          <div className="h-3 bg-[#0B0B0D]/50 rounded-full overflow-hidden border border-[#C6A15B]/10">
            <div
              className={`h-full transition-all duration-500 ${
                resultado.percentual >= 85
                  ? 'bg-green-500'
                  : resultado.percentual >= 70
                    ? 'bg-blue-500'
                    : resultado.percentual >= 55
                      ? 'bg-yellow-500'
                      : resultado.percentual >= 40
                        ? 'bg-orange-500'
                        : 'bg-red-500'
              }`}
              style={{ width: `${resultado.percentual}%` }}
            />
          </div>
          <p className="text-sm text-[#A7A29A]/60 mt-2">
            {getTextoClassificacao(resultado.classificacao)}
          </p>
        </div>
      </div>

      {/* Alertas */}
      {resultado.alertas.length > 0 && (
        <div className="p-4 bg-red-900/15 border-b border-red-500/20">
          <h3 className="text-red-400 font-semibold mb-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            Alertas de Avaliação
          </h3>
          <ul className="space-y-1">
            {resultado.alertas.map((alerta, i) => (
              <li key={i} className="text-red-400 text-sm flex items-start gap-2">
                <span className="text-red-500/70">•</span>
                {alerta}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Dados Pessoais */}
      <div className="p-6 border-b border-[#C6A15B]/10">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-display text-[#C6A15B]">Dados Pessoais</h3>

          {/* Foto de Perfil */}
          {candidatura.dadosPessoais.fotoPerfilUrl && (
            <div className="flex flex-col items-center">
              <div className="w-24 h-32 border-2 border-[#C6A15B]/50 rounded-lg overflow-hidden bg-[#0B0B0D] shadow-md relative">
                <Image
                  src={candidatura.dadosPessoais.fotoPerfilUrl}
                  alt="Foto de Perfil"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <span className="text-xs text-[#A7A29A]/50 mt-1">Foto 3x4</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-[#A7A29A]/50">Nome Completo:</span>
            <p className="text-[#F3EAD8]">
              {candidatura.dadosPessoais.nome} {candidatura.dadosPessoais.ultimoNome}
            </p>
          </div>
          <div>
            <span className="text-[#A7A29A]/50">Email:</span>
            <p className="text-[#F3EAD8]">{candidatura.dadosPessoais.email}</p>
          </div>
          <div>
            <span className="text-[#A7A29A]/50">Telefone:</span>
            <p className="text-[#F3EAD8]">{candidatura.dadosPessoais.telefone}</p>
          </div>
          <div>
            <span className="text-[#A7A29A]/50">CPF:</span>
            <p className="text-[#F3EAD8]">{mascararCPF(candidatura.dadosPessoais.cpf)}</p>
          </div>
          <div>
            <span className="text-[#A7A29A]/50">Data de Nascimento:</span>
            <p className="text-[#F3EAD8]">{formatarData(candidatura.dadosPessoais.dataNascimento)}</p>
          </div>
          <div>
            <span className="text-[#A7A29A]/50">Cidade/Estado:</span>
            <p className="text-[#F3EAD8]">
              {candidatura.dadosPessoais.cidade} - {candidatura.dadosPessoais.estado}
            </p>
          </div>
          <div className="md:col-span-2">
            <span className="text-[#A7A29A]/50">Endereço:</span>
            <p className="text-[#F3EAD8]">
              {candidatura.dadosPessoais.endereco}
              {candidatura.dadosPessoais.complemento && `, ${candidatura.dadosPessoais.complemento}`}
              {' - CEP: '}{candidatura.dadosPessoais.cep}
            </p>
          </div>
          {candidatura.respostas?.comoConheceu && (
            <div className="md:col-span-2">
              <span className="text-[#A7A29A]/50">Como conheceu a Ordem:</span>
              <p className="text-[#F3EAD8]">
                {formatarComoConheceu(candidatura.respostas.comoConheceu, candidatura.respostas.indicadoPor)}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Respostas por Categoria */}
      {Object.entries(categorias).map(([key, categoria]) => {
        if (categoria.items.length === 0) return null
        return (
          <div key={key} className="p-6 border-b border-[#C6A15B]/10">
            <h3 className="text-lg font-display text-[#C6A15B] mb-4">{categoria.titulo}</h3>
            <div className="space-y-4">
              {categoria.items.map((item, i) => {
                const percentualItem = Math.round((item.score / item.maxScore) * 100)
                return (
                  <div key={i} className="bg-[#0B0B0D] p-4 rounded-lg">
                    <div className="flex justify-between items-start gap-4">
                      <p className="text-[#F3EAD8]/90 text-sm font-medium flex-1">{item.pergunta}</p>
                      <span
                        className={`text-xs font-bold px-2 py-1 rounded border ${
                          percentualItem >= 80
                            ? 'bg-green-900/20 text-green-400 border-green-500/30'
                            : percentualItem >= 60
                              ? 'bg-blue-900/20 text-blue-400 border-blue-500/30'
                              : percentualItem >= 40
                                ? 'bg-yellow-900/20 text-yellow-400 border-yellow-500/30'
                                : 'bg-red-900/20 text-red-400 border-red-500/30'
                        }`}
                      >
                        {percentualItem}%
                      </span>
                    </div>
                    <p className="text-[#A7A29A]/70 text-sm mt-2 pl-4 border-l-2 border-[#C6A15B]/30">
                      {item.respostaLabel}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-[#A7A29A]/40">
                      <span>Score: {item.score.toFixed(1)}/{item.maxScore}</span>
                      <span>Peso: {item.peso}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}

      {/* Secao de Certificado (apenas para aprovados) */}
      {status === 'aprovado' && (
        <div className="p-6 border-b border-[#C6A15B]/10 bg-green-900/10 border-t">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-green-900/30 flex items-center justify-center">
              <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-display text-green-400">Certificado de Conclusao - Principio 1</h3>
              <p className="text-sm text-green-400/70">Candidato aprovado - Envie o certificado por email</p>
            </div>
          </div>

          {certificadoMessage && (
            <div className={`mb-4 p-3 rounded-lg text-sm ${
              certificadoMessage.type === 'success'
                ? 'bg-green-900/20 text-green-400 border border-green-500/30'
                : 'bg-red-900/20 text-red-400 border border-red-500/30'
            }`}>
              {certificadoMessage.text}
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleDownloadCertificado}
              disabled={isDownloadingCertificado}
              className="px-4 py-2 bg-[#0B0B0D] border border-[#C6A15B]/20 text-[#C6A15B] rounded-lg hover:bg-[#C6A15B]/10 transition-colors text-sm font-medium flex items-center gap-2 disabled:opacity-50"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              {isDownloadingCertificado ? 'Gerando...' : 'Baixar Certificado'}
            </button>

            <button
              onClick={handleEnviarCertificado}
              disabled={isSendingCertificado}
              className="px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-lg hover:from-green-700 hover:to-emerald-800 transition-colors text-sm font-medium flex items-center gap-2 shadow-md disabled:opacity-50"
            >
              {isSendingCertificado ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Enviando...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Enviar por Email
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Acoes */}
      <div className="p-6 flex flex-col sm:flex-row gap-4 items-center justify-between" style={{ backgroundColor: '#0B0B0D' }}>
        <ButtonPrimary
          variant="default"
          onClick={handleDownloadPDF}
          isLoading={isGeneratingPDF}
          disabled={isGeneratingPDF}
          className="flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          {isGeneratingPDF ? 'Gerando PDF...' : 'Baixar Entrevista PDF'}
        </ButtonPrimary>

        <div className="flex gap-3">
          {status === 'pendente' && onRejeitar && (
            <button
              onClick={() => onRejeitar(candidatura.candidaturaId || '')}
              className="px-4 py-2 bg-red-900/20 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-900/30 transition-colors text-sm font-semibold"
            >
              Rejeitar
            </button>
          )}
          {status !== 'rejeitado' && onAprovar && (
            <button
              onClick={() => onAprovar(candidatura.candidaturaId || '')}
              className={`px-4 py-2 rounded-lg transition-colors text-sm font-semibold flex items-center gap-2 ${
                status === 'aprovado'
                  ? 'bg-blue-900/20 border border-blue-500/30 text-blue-400 hover:bg-blue-900/30'
                  : 'bg-green-900/20 border border-green-500/30 text-green-400 hover:bg-green-900/30'
              }`}
            >
              {status === 'aprovado' ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Reenviar Email de Aprovacao
                </>
              ) : (
                'Aprovar'
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
