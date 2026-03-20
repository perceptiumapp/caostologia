import { supabaseAdmin, Candidatura, CandidaturaRespostas, CandidaturaScoring } from '@/lib/supabase'

export interface CandidaturaCompleta extends Candidatura {
  respostas?: CandidaturaRespostas
  scoring?: CandidaturaScoring
}

// Resultado de verificação de duplicidade
export interface DuplicidadeResult {
  existe: boolean
  tipo?: 'email' | 'cpf' | 'ambos'
  candidatura?: Candidatura
}

// Verificar se já existe candidatura com mesmo email ou CPF
export async function verificarDuplicidade(email: string, cpf: string): Promise<DuplicidadeResult> {
  try {
    // Limpar CPF (remover pontos, traços, etc.)
    const cpfLimpo = cpf.replace(/\D/g, '')
    
    // Buscar por email
    const { data: porEmail, error: emailError } = await supabaseAdmin
      .from('candidaturas')
      .select('*')
      .eq('email', email.toLowerCase().trim())
      .limit(1)

    if (emailError) throw emailError

    // Buscar por CPF
    const { data: porCpf, error: cpfError } = await supabaseAdmin
      .from('candidaturas')
      .select('*')
      .eq('cpf', cpfLimpo)
      .limit(1)

    if (cpfError) throw cpfError

    const temEmail = porEmail && porEmail.length > 0
    const temCpf = porCpf && porCpf.length > 0

    if (temEmail && temCpf) {
      return {
        existe: true,
        tipo: 'ambos',
        candidatura: porEmail[0]
      }
    } else if (temEmail) {
      return {
        existe: true,
        tipo: 'email',
        candidatura: porEmail[0]
      }
    } else if (temCpf) {
      return {
        existe: true,
        tipo: 'cpf',
        candidatura: porCpf[0]
      }
    }

    return { existe: false }
  } catch (error) {
    console.error('Erro ao verificar duplicidade:', error)
    // Em caso de erro, permitir continuar (fail-open para não bloquear usuários legítimos)
    return { existe: false }
  }
}

export interface CreateCandidaturaInput {
  dadosPessoais: {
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
  perguntas: {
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
  }
  aceitaLGPD: boolean
  fotoPerfilUrl?: string
  scoring: {
    status: 'APROVADO' | 'EM_ANALISE' | 'REPROVADO'
    pontuacaoTotal: number
    pontuacaoMaxima: number
    percentual: number
    detalhesPerguntas?: Record<string, unknown>
  }
}

// Gerar ID único para candidatura
function generateCandidaturaId(): string {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `CAND-${timestamp}-${random}`
}

// Criar nova candidatura
export async function createCandidatura(input: CreateCandidaturaInput): Promise<{ data: CandidaturaCompleta | null; error: Error | null }> {
  const candidaturaId = generateCandidaturaId()
  
  console.log('🔵 [createCandidatura] Iniciando criação:', candidaturaId)
  console.log('🔵 [createCandidatura] Email:', input.dadosPessoais.email)
  console.log('🔵 [createCandidatura] CPF:', input.dadosPessoais.cpf)
  
  try {
    // 1. Inserir candidatura principal
    const candidaturaInsert = {
      candidatura_id: candidaturaId,
      status: 'pendente' as const,
      nome: input.dadosPessoais.nome,
      ultimo_nome: input.dadosPessoais.ultimoNome,
      email: input.dadosPessoais.email,
      telefone: input.dadosPessoais.telefone,
      cpf: input.dadosPessoais.cpf,
      data_nascimento: input.dadosPessoais.dataNascimento,
      cidade_iniciacao: input.dadosPessoais.cidadeIniciacao,
      endereco: input.dadosPessoais.endereco,
      complemento: input.dadosPessoais.complemento || null,
      cidade: input.dadosPessoais.cidade,
      estado: input.dadosPessoais.estado,
      cep: input.dadosPessoais.cep,
      foto_perfil_url: input.fotoPerfilUrl || null,
      aceita_lgpd: input.aceitaLGPD
    }
    
    console.log('🔵 [createCandidatura] Inserindo candidatura:', JSON.stringify(candidaturaInsert, null, 2))
    
    const { data: candidatura, error: candidaturaError } = await supabaseAdmin
      .from('candidaturas')
      .insert(candidaturaInsert)
      .select()
      .single()

    if (candidaturaError) {
      console.error('❌ [createCandidatura] Erro ao inserir candidatura:', candidaturaError)
      throw candidaturaError
    }
    
    console.log('✅ [createCandidatura] Candidatura inserida:', candidatura.id)

    // 2. Inserir respostas
    console.log('🔵 [createCandidatura] Inserindo respostas para candidatura:', candidatura.id)
    const { data: respostas, error: respostasError } = await supabaseAdmin
      .from('candidatura_respostas')
      .insert({
        candidatura_id: candidatura.id,
        dependentes_menores: input.perguntas.dependentesMenores,
        ordem_tradicional: input.perguntas.ordemTradicional,
        ordem_tradicional_quais: input.perguntas.ordemTradicionalQuais || null,
        disposicao_estudar: input.perguntas.disposicaoEstudar,
        proponho_praticar: input.perguntas.proponhoPraticar,
        acredita_deus: input.perguntas.acreditaDeus,
        respeita_diversidade: input.perguntas.respeitaDiversidade,
        respeita_leis: input.perguntas.respeitaLeis,
        comprometo_estatutos: input.perguntas.comprometoEstatutos,
        compreendo_conhecimento: input.perguntas.compreendoConhecimento,
        entendimento_taxa: input.perguntas.entendimentoTaxa,
        reacao_desafios: input.perguntas.reacaoDesafios,
        valoriza_jornada: input.perguntas.valorizaJornada,
        lida_informacoes: input.perguntas.lidaInformacoes,
        qualidades_identifica: input.perguntas.qualidadesIdentifica,
        como_conheceu: input.perguntas.comoConheceu,
        indicado_por: input.perguntas.indicadoPor || null
      })
      .select()
      .single()

    if (respostasError) {
      console.error('❌ [createCandidatura] Erro ao inserir respostas:', respostasError)
      throw respostasError
    }
    console.log('✅ [createCandidatura] Respostas inseridas')

    // 3. Inserir scoring
    console.log('🔵 [createCandidatura] Inserindo scoring:', input.scoring)
    const { data: scoring, error: scoringError } = await supabaseAdmin
      .from('candidatura_scoring')
      .insert({
        candidatura_id: candidatura.id,
        pontuacao_total: input.scoring.pontuacaoTotal,
        pontuacao_maxima: input.scoring.pontuacaoMaxima,
        percentual: input.scoring.percentual,
        status: input.scoring.status,
        detalhes_perguntas: input.scoring.detalhesPerguntas || null
      })
      .select()
      .single()

    if (scoringError) {
      console.error('❌ [createCandidatura] Erro ao inserir scoring:', scoringError)
      throw scoringError
    }
    console.log('✅ [createCandidatura] Scoring inserido')
    console.log('✅ [createCandidatura] Candidatura criada com sucesso!')

    return {
      data: {
        ...candidatura,
        respostas,
        scoring
      },
      error: null
    }
  } catch (error) {
    console.error('❌ [createCandidatura] Erro geral ao criar candidatura:', error)
    return {
      data: null,
      error: error as Error
    }
  }
}

// Listar candidaturas
export async function listCandidaturas(status?: string): Promise<{ data: CandidaturaCompleta[] | null; error: Error | null }> {
  try {
    let query = supabaseAdmin
      .from('candidaturas')
      .select(`
        *,
        candidatura_respostas (*),
        candidatura_scoring (*)
      `)
      .order('data_envio', { ascending: false })

    if (status) {
      query = query.eq('status', status)
    }

    const { data, error } = await query

    if (error) throw error

    // Mapear para formato esperado
    const candidaturas = data?.map(c => ({
      ...c,
      respostas: c.candidatura_respostas?.[0],
      scoring: c.candidatura_scoring?.[0]
    })) || []

    return { data: candidaturas, error: null }
  } catch (error) {
    console.error('Erro ao listar candidaturas:', error)
    return { data: null, error: error as Error }
  }
}

// Buscar candidatura por ID
export async function getCandidaturaById(id: string): Promise<{ data: CandidaturaCompleta | null; error: Error | null }> {
  try {
    // Determinar se é UUID ou candidatura_id baseado no formato
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
    const filterField = isUuid ? 'id' : 'candidatura_id'

    const { data, error } = await supabaseAdmin
      .from('candidaturas')
      .select(`
        *,
        candidatura_respostas (*),
        candidatura_scoring (*)
      `)
      .eq(filterField, id)
      .single()

    if (error) throw error

    return {
      data: {
        ...data,
        respostas: data.candidatura_respostas?.[0],
        scoring: data.candidatura_scoring?.[0]
      },
      error: null
    }
  } catch (error) {
    console.error('Erro ao buscar candidatura:', error)
    return { data: null, error: error as Error }
  }
}

// Atualizar status da candidatura
export async function updateCandidaturaStatus(
  id: string, 
  status: 'pendente' | 'aprovado' | 'rejeitado',
  aprovadoPor?: string
): Promise<{ data: Candidatura | null; error: Error | null }> {
  try {
    const updateData: Record<string, unknown> = { status }
    
    if (status === 'aprovado') {
      updateData.data_aprovacao = new Date().toISOString()
      if (aprovadoPor) updateData.aprovado_por = aprovadoPor
    } else if (status === 'rejeitado') {
      updateData.data_rejeicao = new Date().toISOString()
    }

    // Determinar se é UUID ou candidatura_id baseado no formato
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
    const filterField = isUuid ? 'id' : 'candidatura_id'

    console.log(`🔵 [updateCandidaturaStatus] Atualizando ${filterField}=${id} para status=${status}`)

    const { data, error } = await supabaseAdmin
      .from('candidaturas')
      .update(updateData)
      .eq(filterField, id)
      .select()
      .single()

    if (error) throw error

    console.log('✅ [updateCandidaturaStatus] Status atualizado com sucesso')
    return { data, error: null }
  } catch (error) {
    console.error('Erro ao atualizar status:', error)
    return { data: null, error: error as Error }
  }
}

// Buscar candidatura por email
export async function getCandidaturaByEmail(email: string): Promise<{ data: CandidaturaCompleta[] | null; error: Error | null }> {
  try {
    const { data, error } = await supabaseAdmin
      .from('candidaturas')
      .select(`
        *,
        candidatura_respostas (*),
        candidatura_scoring (*)
      `)
      .eq('email', email)
      .order('data_envio', { ascending: false })

    if (error) throw error

    const candidaturas = data?.map(c => ({
      ...c,
      respostas: c.candidatura_respostas?.[0],
      scoring: c.candidatura_scoring?.[0]
    })) || []

    return { data: candidaturas, error: null }
  } catch (error) {
    console.error('Erro ao buscar por email:', error)
    return { data: null, error: error as Error }
  }
}
