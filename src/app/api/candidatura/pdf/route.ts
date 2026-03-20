import { NextRequest, NextResponse } from 'next/server'
import {
  CandidaturaCompleta,
  calcularScore,
  getTextoClassificacao,
  formatarData,
  mascararCPF,
  PERGUNTAS_FILIACAO,
} from '@/lib/filiacao-scoring'

/**
 * POST /api/candidatura/pdf
 * Retorna os dados para gerar o PDF no cliente
 * (A geração do PDF é feita no cliente com jsPDF)
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const candidatura: CandidaturaCompleta = body.candidatura

    if (!candidatura || !candidatura.dadosPessoais || !candidatura.respostas) {
      return NextResponse.json(
        { error: 'Dados da candidatura incompletos' },
        { status: 400 }
      )
    }

    // Calcular score
    const resultado = calcularScore(candidatura.respostas)

    // Montar dados formatados para o PDF
    const dadosFormatados = {
      candidatura: {
        ...candidatura,
        dadosPessoais: {
          ...candidatura.dadosPessoais,
          cpfMascarado: mascararCPF(candidatura.dadosPessoais.cpf),
          dataNascimentoFormatada: formatarData(candidatura.dadosPessoais.dataNascimento),
        },
      },
      score: resultado,
      classificacaoTexto: getTextoClassificacao(resultado.classificacao),
      perguntas: PERGUNTAS_FILIACAO,
      dataGeracao: new Date().toISOString(),
    }

    return NextResponse.json(dadosFormatados)
  } catch (error) {
    console.error('Erro ao processar candidatura:', error)
    return NextResponse.json(
      { error: 'Erro interno ao processar candidatura' },
      { status: 500 }
    )
  }
}

/**
 * GET /api/candidatura/pdf?id=xxx
 * Busca uma candidatura pelo ID e retorna os dados para gerar o PDF
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'ID da candidatura não fornecido' },
        { status: 400 }
      )
    }

    // TODO: Buscar candidatura do banco de dados pelo ID
    // Por enquanto, retorna erro pois não temos persistência implementada
    return NextResponse.json(
      { error: 'Busca por ID ainda não implementada. Use POST com os dados da candidatura.' },
      { status: 501 }
    )
  } catch (error) {
    console.error('Erro ao buscar candidatura:', error)
    return NextResponse.json(
      { error: 'Erro interno ao buscar candidatura' },
      { status: 500 }
    )
  }
}
