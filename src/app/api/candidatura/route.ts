import { NextRequest, NextResponse } from 'next/server'
import { listCandidaturas, updateCandidaturaStatus } from '@/lib/services/candidaturas.service'
import { 
  listarCandidaturas as listarCandidaturasLocal, 
  listarCandidaturasPorStatus as listarCandidaturasPorStatusLocal,
  atualizarStatusCandidatura as atualizarStatusLocal
} from '@/lib/candidaturas-store'

/**
 * GET /api/candidatura
 * Lista todas as entrevistas ou filtra por status
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status') as 'pendente' | 'aprovado' | 'rejeitado' | null
    const source = searchParams.get('source') // 'local' para usar armazenamento local

    // Se forçar fonte local
    if (source === 'local') {
      let candidaturas
      if (status && ['pendente', 'aprovado', 'rejeitado'].includes(status)) {
        candidaturas = await listarCandidaturasPorStatusLocal(status)
      } else {
        candidaturas = await listarCandidaturasLocal()
      }

      return NextResponse.json({
        success: true,
        data: candidaturas,
        total: candidaturas.length,
        source: 'local'
      })
    }

    // Tentar buscar do Supabase primeiro
    const { data: candidaturasDb, error: dbError } = await listCandidaturas(status || undefined)

    if (dbError || !candidaturasDb || candidaturasDb.length === 0) {
      // Fallback para armazenamento local
      console.log('⚠️ Supabase indisponível ou vazio, usando armazenamento local')
      
      let candidaturas
      if (status && ['pendente', 'aprovado', 'rejeitado'].includes(status)) {
        candidaturas = await listarCandidaturasPorStatusLocal(status)
      } else {
        candidaturas = await listarCandidaturasLocal()
      }

      return NextResponse.json({
        success: true,
        data: candidaturas,
        total: candidaturas.length,
        source: 'local'
      })
    }

    // Mapear dados do Supabase para o formato esperado pelo frontend
    const candidaturasFormatadas = candidaturasDb.map(c => ({
      candidaturaId: c.candidatura_id,
      dataEnvio: c.data_envio,
      status: c.status,
      dadosPessoais: {
        nome: c.nome,
        ultimoNome: c.ultimo_nome,
        email: c.email,
        telefone: c.telefone,
        cpf: c.cpf,
        dataNascimento: c.data_nascimento,
        cidadeIniciacao: c.cidade_iniciacao,
        endereco: c.endereco,
        complemento: c.complemento,
        cidade: c.cidade,
        estado: c.estado,
        cep: c.cep,
        fotoPerfilUrl: c.foto_perfil_url || undefined,
      },
      respostas: c.respostas ? {
        dependentesMenores: c.respostas.dependentes_menores,
        ordemTradicional: c.respostas.ordem_tradicional,
        ordemTradicionalQuais: c.respostas.ordem_tradicional_quais,
        disposicaoEstudar: c.respostas.disposicao_estudar,
        proponhoPraticar: c.respostas.proponho_praticar,
        acreditaDeus: c.respostas.acredita_deus,
        respeitaDiversidade: c.respostas.respeita_diversidade,
        respeitaLeis: c.respostas.respeita_leis,
        comprometoEstatutos: c.respostas.comprometo_estatutos,
        compreendoConhecimento: c.respostas.compreendo_conhecimento,
        entendimentoTaxa: c.respostas.entendimento_taxa,
        reacaoDesafios: c.respostas.reacao_desafios,
        valorizaJornada: c.respostas.valoriza_jornada,
        lidaInformacoes: c.respostas.lida_informacoes,
        qualidadesIdentifica: c.respostas.qualidades_identifica,
        comoConheceu: c.respostas.como_conheceu || undefined,
        indicadoPor: c.respostas.indicado_por || undefined,
        cidadeIniciacao: c.cidade_iniciacao,
      } : undefined,
      scoring: c.scoring ? {
        status: c.scoring.status,
        pontuacaoTotal: c.scoring.pontuacao_total,
        pontuacaoMaxima: c.scoring.pontuacao_maxima,
        percentual: c.scoring.percentual,
      } : undefined,
    }))

    return NextResponse.json({
      success: true,
      data: candidaturasFormatadas,
      total: candidaturasFormatadas.length,
      source: 'supabase'
    })
  } catch (error) {
    console.error('Erro ao listar entrevistas:', error)
    return NextResponse.json(
      { success: false, error: 'Erro ao listar entrevistas' },
      { status: 500 }
    )
  }
}

/**
 * PATCH /api/candidatura
 * Atualiza o status de uma entrevista
 */
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { candidaturaId, status } = body

    if (!candidaturaId) {
      return NextResponse.json(
        { success: false, error: 'ID da entrevista não fornecido' },
        { status: 400 }
      )
    }

    if (!status || !['pendente', 'aprovado', 'rejeitado'].includes(status)) {
      return NextResponse.json(
        { success: false, error: 'Status inválido' },
        { status: 400 }
      )
    }

    // Atualizar no Supabase
    const { data: candidaturaDb, error: dbError } = await updateCandidaturaStatus(candidaturaId, status)

    if (dbError) {
      console.error('Erro ao atualizar no Supabase:', dbError)
    } else {
      console.log('✅ Status atualizado no Supabase:', candidaturaDb?.candidatura_id)
    }

    // Também atualizar no store local
    const candidaturaLocal = await atualizarStatusLocal(candidaturaId, status)

    if (!candidaturaDb && !candidaturaLocal) {
      return NextResponse.json(
        { success: false, error: 'Entrevista não encontrada' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: candidaturaDb || candidaturaLocal,
      message: `Entrevista ${candidaturaId} atualizada para ${status}`,
    })
  } catch (error) {
    console.error('Erro ao atualizar entrevista:', error)
    return NextResponse.json(
      { success: false, error: 'Erro ao atualizar entrevista' },
      { status: 500 }
    )
  }
}
