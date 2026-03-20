import { NextRequest, NextResponse } from 'next/server'
import { calcularScore } from '@/lib/scoring'
import { enviarEmailCandidatura, gerarEmailParaIA } from '@/lib/email-service'
import { createCandidatura, verificarDuplicidade } from '@/lib/services/candidaturas.service'
import { adicionarCandidatura } from '@/lib/candidaturas-store'

// Tipos para validação
interface DadosPessoais {
  nome: string
  ultimoNome: string
  email: string
  telefone: string
  cpf: string
  dataNascimento: string
  cidadeIniciacao: string
  endereco: string
  complemento?: string
  cidade: string
  estado: string
  cep: string
}

interface Perguntas {
  dependentesMenores: string
  ordemTradicional: string
  ordemTradicionalQuais?: string
  disposicaoEstudar: string
  proponhoPraticar: string
  acreditaDeus: string
  respeitaDiversidade: string
  respeitaLeis: string
  comprometoEstatutos: string
  compreendoConhecimento: string
  entendimentoTaxa: string
  reacaoDesafios: string
  valorizaJornada: string
  lidaInformacoes: string
  qualidadesIdentifica: string
  comoConheceu: string
  indicadoPor?: string
  aceitaLGPD: boolean
}

interface FiliacaoPayload {
  dadosPessoais: DadosPessoais
  perguntas: Perguntas
  fotoPerfilUrl?: string
}

// Validação simples sem dependência de Zod em runtime
function validatePayload(body: unknown): { valid: boolean; errors: Array<{ field: string; message: string }> } {
  const errors: Array<{ field: string; message: string }> = []
  
  if (!body || typeof body !== 'object') {
    return { valid: false, errors: [{ field: 'body', message: 'Payload inválido' }] }
  }

  const data = body as Partial<FiliacaoPayload>

  // Validar dados pessoais
  if (!data.dadosPessoais) {
    errors.push({ field: 'dadosPessoais', message: 'Dados pessoais são obrigatórios' })
  } else {
    const dp = data.dadosPessoais
    if (!dp.nome) errors.push({ field: 'dadosPessoais.nome', message: 'Nome é obrigatório' })
    if (!dp.ultimoNome) errors.push({ field: 'dadosPessoais.ultimoNome', message: 'Último nome é obrigatório' })
    if (!dp.email) errors.push({ field: 'dadosPessoais.email', message: 'Email é obrigatório' })
    if (!dp.telefone) errors.push({ field: 'dadosPessoais.telefone', message: 'Telefone é obrigatório' })
    if (!dp.cpf) errors.push({ field: 'dadosPessoais.cpf', message: 'CPF é obrigatório' })
    if (!dp.dataNascimento) errors.push({ field: 'dadosPessoais.dataNascimento', message: 'Data de nascimento é obrigatória' })
    if (!dp.endereco) errors.push({ field: 'dadosPessoais.endereco', message: 'Endereço é obrigatório' })
    if (!dp.cidade) errors.push({ field: 'dadosPessoais.cidade', message: 'Cidade é obrigatória' })
    if (!dp.estado) errors.push({ field: 'dadosPessoais.estado', message: 'Estado é obrigatório' })
    if (!dp.cep) errors.push({ field: 'dadosPessoais.cep', message: 'CEP é obrigatório' })
  }

  // Validar perguntas
  if (!data.perguntas) {
    errors.push({ field: 'perguntas', message: 'Perguntas são obrigatórias' })
  } else {
    const p = data.perguntas
    if (!p.dependentesMenores) errors.push({ field: 'perguntas.dependentesMenores', message: 'Esta pergunta é obrigatória' })
    if (!p.ordemTradicional) errors.push({ field: 'perguntas.ordemTradicional', message: 'Esta pergunta é obrigatória' })
    if (!p.disposicaoEstudar) errors.push({ field: 'perguntas.disposicaoEstudar', message: 'Esta pergunta é obrigatória' })
    if (!p.aceitaLGPD) errors.push({ field: 'perguntas.aceitaLGPD', message: 'Você deve aceitar os termos da LGPD' })
  }

  return { valid: errors.length === 0, errors }
}

/**
 * POST /api/candidates/submit
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validação
    const validation = validatePayload(body)

    if (!validation.valid) {
      return NextResponse.json(
        {
          success: false,
          error: 'Dados inválidos',
          details: validation.errors.map((e) => ({
            field: e.field,
            message: e.message,
            code: 'validation_error',
          })),
          message: 'Por favor, corrija os erros no formulário',
        },
        { status: 400 }
      )
    }

    const validatedData = body as FiliacaoPayload
    
    // VERIFICAR DUPLICIDADE NO BANCO DE DADOS
    console.log('🔍 Verificando duplicidade para:', validatedData.dadosPessoais.email, validatedData.dadosPessoais.cpf)
    const duplicidade = await verificarDuplicidade(
      validatedData.dadosPessoais.email,
      validatedData.dadosPessoais.cpf
    )

    if (duplicidade.existe) {
      console.log('⚠️ Candidatura duplicada encontrada:', duplicidade.tipo)
      
      let mensagem = ''
      if (duplicidade.tipo === 'ambos') {
        mensagem = 'Já existe uma entrevista registrada com este email e CPF.'
      } else if (duplicidade.tipo === 'email') {
        mensagem = 'Já existe uma entrevista registrada com este email.'
      } else {
        mensagem = 'Já existe uma entrevista registrada com este CPF.'
      }

      return NextResponse.json(
        {
          success: false,
          error: 'DUPLICIDADE',
          message: mensagem,
          duplicidade: {
            tipo: duplicidade.tipo,
            status: duplicidade.candidatura?.status,
            dataEnvio: duplicidade.candidatura?.data_envio
          }
        },
        { status: 409 } // Conflict
      )
    }

    const candidaturaId = generateCandidaturaId()
    const dataEnvio = new Date().toISOString()

    // Calcular score do candidato
    const scoring = calcularScore(validatedData.perguntas)

    // Mapear status do scoring para o formato do banco
    const statusDb = scoring.status === 'APROVADO' ? 'APROVADO' : 
                     scoring.status === 'REPROVADO' ? 'REPROVADO' : 'EM_ANALISE'

    // SALVAR NO SUPABASE
    console.log('💾 Salvando candidatura no Supabase...')
    const { data: candidaturaDb, error: dbError } = await createCandidatura({
      dadosPessoais: {
        nome: validatedData.dadosPessoais.nome,
        ultimoNome: validatedData.dadosPessoais.ultimoNome,
        email: validatedData.dadosPessoais.email.toLowerCase().trim(),
        telefone: validatedData.dadosPessoais.telefone,
        cpf: validatedData.dadosPessoais.cpf.replace(/\D/g, ''), // Limpar CPF
        dataNascimento: validatedData.dadosPessoais.dataNascimento,
        cidadeIniciacao: validatedData.dadosPessoais.cidadeIniciacao,
        endereco: validatedData.dadosPessoais.endereco,
        complemento: validatedData.dadosPessoais.complemento,
        cidade: validatedData.dadosPessoais.cidade,
        estado: validatedData.dadosPessoais.estado,
        cep: validatedData.dadosPessoais.cep,
      },
      fotoPerfilUrl: validatedData.fotoPerfilUrl,
      perguntas: {
        dependentesMenores: validatedData.perguntas.dependentesMenores,
        ordemTradicional: validatedData.perguntas.ordemTradicional,
        ordemTradicionalQuais: validatedData.perguntas.ordemTradicionalQuais,
        disposicaoEstudar: validatedData.perguntas.disposicaoEstudar,
        proponhoPraticar: validatedData.perguntas.proponhoPraticar,
        acreditaDeus: validatedData.perguntas.acreditaDeus,
        respeitaDiversidade: validatedData.perguntas.respeitaDiversidade,
        respeitaLeis: validatedData.perguntas.respeitaLeis,
        comprometoEstatutos: validatedData.perguntas.comprometoEstatutos,
        compreendoConhecimento: validatedData.perguntas.compreendoConhecimento,
        entendimentoTaxa: validatedData.perguntas.entendimentoTaxa,
        reacaoDesafios: validatedData.perguntas.reacaoDesafios,
        valorizaJornada: validatedData.perguntas.valorizaJornada,
        lidaInformacoes: validatedData.perguntas.lidaInformacoes,
        qualidadesIdentifica: validatedData.perguntas.qualidadesIdentifica,
        comoConheceu: validatedData.perguntas.comoConheceu,
        indicadoPor: validatedData.perguntas.indicadoPor,
      },
      aceitaLGPD: validatedData.perguntas.aceitaLGPD,
      scoring: {
        status: statusDb,
        pontuacaoTotal: scoring.pontuacaoTotal,
        pontuacaoMaxima: scoring.pontuacaoMaxima,
        percentual: scoring.percentual,
      }
    })

    if (dbError) {
      console.error('❌ Erro ao salvar no Supabase:', dbError)
      // Não bloquear o processo, continuar com armazenamento local como fallback
    } else {
      console.log('✅ Candidatura salva no Supabase com ID:', candidaturaDb?.candidatura_id)
    }

    // Também salvar no store local como backup
    try {
      await adicionarCandidatura({
        candidaturaId: candidaturaDb?.candidatura_id || candidaturaId,
        dataEnvio,
        status: 'pendente',
        dadosPessoais: validatedData.dadosPessoais,
        respostas: {
          dependentesMenores: validatedData.perguntas.dependentesMenores,
          ordemTradicional: validatedData.perguntas.ordemTradicional,
          ordemTradicionalQuais: validatedData.perguntas.ordemTradicionalQuais,
          disposicaoEstudar: validatedData.perguntas.disposicaoEstudar,
          proponhoPraticar: validatedData.perguntas.proponhoPraticar,
          acreditaDeus: validatedData.perguntas.acreditaDeus,
          respeitaDiversidade: validatedData.perguntas.respeitaDiversidade,
          respeitaLeis: validatedData.perguntas.respeitaLeis,
          comprometoEstatutos: validatedData.perguntas.comprometoEstatutos,
          compreendoConhecimento: validatedData.perguntas.compreendoConhecimento,
          entendimentoTaxa: validatedData.perguntas.entendimentoTaxa,
          reacaoDesafios: validatedData.perguntas.reacaoDesafios,
          valorizaJornada: validatedData.perguntas.valorizaJornada,
          lidaInformacoes: validatedData.perguntas.lidaInformacoes,
          qualidadesIdentifica: validatedData.perguntas.qualidadesIdentifica,
          comoConheceu: validatedData.perguntas.comoConheceu,
          indicadoPor: validatedData.perguntas.indicadoPor,
        },
        scoring: {
          status: scoring.status,
          pontuacaoTotal: scoring.pontuacaoTotal,
          pontuacaoMaxima: scoring.pontuacaoMaxima,
          percentual: scoring.percentual,
        },
      })
      console.log('✅ Candidatura salva no armazenamento local')
    } catch (localError) {
      console.error('⚠️ Erro ao salvar localmente:', localError)
    }

    // Processar candidatura e enviar email
    const resultado = await processCandidatura({
      candidaturaId: candidaturaDb?.candidatura_id || candidaturaId,
      dataEnvio,
      dadosPessoais: validatedData.dadosPessoais,
      perguntas: validatedData.perguntas,
      scoring,
    })

    // Resposta de sucesso com análise
    return NextResponse.json(
      {
        success: true,
        message: 'Entrevista enviada com sucesso!',
        data: {
          candidaturaId: candidaturaDb?.candidatura_id || candidaturaId,
          submittedAt: dataEnvio,
          analise: {
            status: scoring.status,
            pontuacao: `${scoring.pontuacaoTotal}/${scoring.pontuacaoMaxima}`,
            percentual: `${scoring.percentual}%`,
          },
          emailEnviado: resultado.emailEnviado,
          salvoNoBanco: !dbError,
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Erro ao processar entrevista:', error)

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Formato inválido',
          message: 'O corpo da requisição deve ser um JSON válido',
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Erro interno do servidor',
        message: 'Ocorreu um erro ao processar sua entrevista. Tente novamente mais tarde.',
      },
      { status: 500 }
    )
  }
}

interface ProcessCandidaturaData {
  candidaturaId: string
  dataEnvio: string
  dadosPessoais: DadosPessoais
  perguntas: Perguntas
  scoring: ReturnType<typeof calcularScore>
}

async function processCandidatura(data: ProcessCandidaturaData): Promise<{ emailEnviado: boolean }> {
  console.log('======================================')
  console.log('PROCESSANDO ENTREVISTA')
  console.log('======================================')
  console.log('ID:', data.candidaturaId)
  console.log('Nome:', `${data.dadosPessoais.nome} ${data.dadosPessoais.ultimoNome}`)
  console.log('Email:', data.dadosPessoais.email)
  console.log('======================================')
  console.log('ANÁLISE AUTOMÁTICA:')
  console.log('Status:', data.scoring.status)
  console.log('Pontuação:', `${data.scoring.pontuacaoTotal}/${data.scoring.pontuacaoMaxima} (${data.scoring.percentual}%)`)
  console.log('======================================')
  
  // Gerar conteúdo do email para log
  const emailContent = gerarEmailParaIA(data)
  console.log('Assunto do Email:', emailContent.assunto)
  
  // Enviar email para o admin (contato@caostologia.com.br)
  const emailResult = await enviarEmailCandidatura(data)
  
  if (emailResult.success) {
    console.log('✅ Email enviado para administração!')
  } else {
    console.log('❌ Falha ao enviar email:', emailResult.error)
  }
  
  console.log('======================================')
  
  return { emailEnviado: emailResult.success }
}

function generateCandidaturaId(): string {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substring(2, 9)
  return `CAND-${timestamp}-${random}`.toUpperCase()
}

/**
 * GET /api/candidates/submit
 */
export async function GET() {
  return NextResponse.json(
    {
      endpoint: '/api/candidates/submit',
      method: 'POST',
      description: 'Endpoint para submeter entrevista de filiação à Caostologia',
      requiredFields: {
        dadosPessoais: ['nome', 'ultimoNome', 'email', 'telefone', 'cpf', 'dataNascimento', 'endereco', 'cidade', 'estado', 'cep'],
        perguntas: ['dependentesMenores', 'ordemTradicional', 'disposicaoEstudar', 'aceitaLGPD'],
      },
    },
    { status: 200 }
  )
}
