/**
 * SISTEMA DE SCORING - ANÁLISE DE CANDIDATURA
 * ============================================
 * 
 * Este sistema calcula uma pontuação baseada nas respostas do candidato.
 * Usado para pré-análise automática por IA.
 */

export interface ScoringResult {
  pontuacaoTotal: number
  pontuacaoMaxima: number
  percentual: number
  status: 'APROVADO' | 'ANALISE_MANUAL' | 'REPROVADO'
  categorias: {
    compromisso: { pontos: number; maximo: number }
    alinhamento: { pontos: number; maximo: number }
    valores: { pontos: number; maximo: number }
    perfil: { pontos: number; maximo: number }
  }
  alertas: string[]
  destaques: string[]
}

interface PerguntasFormulario {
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
}

/**
 * Calcula o score do candidato baseado nas respostas
 */
export function calcularScore(perguntas: PerguntasFormulario): ScoringResult {
  const alertas: string[] = []
  const destaques: string[] = []
  
  // =========================================================
  // CATEGORIA: COMPROMISSO (máximo 25 pontos)
  // =========================================================
  let compromisso = 0
  const maxCompromisso = 25
  
  // Disposição para estudar (0-8 pontos)
  switch (perguntas.disposicaoEstudar) {
    case 'totalmente':
      compromisso += 8
      destaques.push('Alta disposição para estudar e aplicar conhecimento')
      break
    case 'parcialmente':
      compromisso += 4
      alertas.push('Compromisso parcial com estudos')
      break
    case 'nao':
      compromisso += 0
      alertas.push('Sem compromisso com estudos - apenas curiosidade')
      break
  }
  
  // Propõe praticar (0-8 pontos)
  switch (perguntas.proponhoPraticar) {
    case 'sim':
      compromisso += 8
      destaques.push('Comprometido com prática diária')
      break
    case 'parcialmente':
      compromisso += 4
      break
    case 'nao':
      compromisso += 0
      alertas.push('Sem interesse em aplicação prática')
      break
  }
  
  // Compromisso com estatutos (0-9 pontos)
  switch (perguntas.comprometoEstatutos) {
    case 'sim':
      compromisso += 9
      break
    case 'parcialmente':
      compromisso += 4
      alertas.push('Questionamentos sobre estatutos')
      break
    case 'nao':
      compromisso += 0
      alertas.push('Não aceita normas da Ordem')
      break
  }
  
  // =========================================================
  // CATEGORIA: ALINHAMENTO ESPIRITUAL (máximo 25 pontos)
  // =========================================================
  let alinhamento = 0
  const maxAlinhamento = 25
  
  // Acredita em Deus/Ser Superior (0-10 pontos)
  switch (perguntas.acreditaDeus) {
    case 'sim':
      alinhamento += 10
      destaques.push('Crença estabelecida em força superior')
      break
    case 'parcialmente':
      alinhamento += 6
      break
    case 'nao':
      alinhamento += 2
      alertas.push('Ceticismo em relação a divindade')
      break
  }
  
  // Compreende conhecimento sagrado (0-8 pontos)
  switch (perguntas.compreendoConhecimento) {
    case 'sim':
      alinhamento += 8
      break
    case 'parcialmente':
      alinhamento += 4
      alertas.push('Visão parcial sobre sigilo do conhecimento')
      break
    case 'nao':
      alinhamento += 0
      alertas.push('Não compreende necessidade de sigilo')
      break
  }
  
  // O que valoriza na jornada (0-7 pontos)
  switch (perguntas.valorizaJornada) {
    case 'autoconhecimento':
      alinhamento += 7
      destaques.push('Foco em autoconhecimento')
      break
    case 'tradicao':
      alinhamento += 7
      destaques.push('Valoriza tradição e rituais')
      break
    case 'conexao':
      alinhamento += 7
      destaques.push('Busca conexão espiritual')
      break
  }
  
  // =========================================================
  // CATEGORIA: VALORES E ÉTICA (máximo 25 pontos)
  // =========================================================
  let valores = 0
  const maxValores = 25
  
  // Respeita diversidade (0-10 pontos)
  switch (perguntas.respeitaDiversidade) {
    case 'sim':
      valores += 10
      break
    case 'parcialmente':
      valores += 5
      alertas.push('Dificuldades com diversidade')
      break
    case 'nao':
      valores += 0
      alertas.push('CRÍTICO: Não respeita diversidade')
      break
  }
  
  // Respeita leis (0-8 pontos)
  switch (perguntas.respeitaLeis) {
    case 'sim':
      valores += 8
      break
    case 'parcialmente':
      valores += 4
      break
    case 'nao':
      valores += 0
      alertas.push('CRÍTICO: Não respeita leis do país')
      break
  }
  
  // Entendimento sobre taxa (0-7 pontos)
  switch (perguntas.entendimentoTaxa) {
    case 'sim':
      valores += 7
      break
    case 'parcialmente':
      valores += 4
      alertas.push('Dificuldades financeiras declaradas')
      break
  }
  
  // =========================================================
  // CATEGORIA: PERFIL COMPORTAMENTAL (máximo 25 pontos)
  // =========================================================
  let perfil = 0
  const maxPerfil = 25
  
  // Reação a desafios (0-9 pontos)
  switch (perguntas.reacaoDesafios) {
    case 'persisto':
      perfil += 9
      destaques.push('Perfil resiliente e persistente')
      break
    case 'analiso':
      perfil += 7
      destaques.push('Perfil analítico')
      break
    case 'evito':
      perfil += 3
      alertas.push('Tendência a evitar desafios')
      break
  }
  
  // Como lida com informações novas (0-8 pontos)
  switch (perguntas.lidaInformacoes) {
    case 'pesquiso':
      perfil += 8
      destaques.push('Perfil investigativo')
      break
    case 'aceito':
      perfil += 7
      destaques.push('Mente aberta')
      break
    case 'resistencio':
      perfil += 4
      alertas.push('Resistência inicial a novidades')
      break
  }
  
  // Qualidades identificadas (0-8 pontos)
  switch (perguntas.qualidadesIdentifica) {
    case 'determinacao':
      perfil += 8
      destaques.push('Determinação como qualidade principal')
      break
    case 'paciencia':
      perfil += 8
      destaques.push('Paciência como qualidade principal')
      break
    case 'criatividade':
      perfil += 8
      destaques.push('Criatividade como qualidade principal')
      break
  }
  
  // =========================================================
  // BÔNUS E PENALIDADES
  // =========================================================
  
  // Bônus: Experiência prévia em ordens tradicionais
  if (perguntas.ordemTradicional === 'sim' && perguntas.ordemTradicionalQuais) {
    destaques.push(`Experiência prévia: ${perguntas.ordemTradicionalQuais}`)
  }
  
  // =========================================================
  // CÁLCULO FINAL
  // =========================================================
  const pontuacaoTotal = compromisso + alinhamento + valores + perfil
  const pontuacaoMaxima = maxCompromisso + maxAlinhamento + maxValores + maxPerfil
  const percentual = Math.round((pontuacaoTotal / pontuacaoMaxima) * 100)
  
  // Determinar status
  let status: 'APROVADO' | 'ANALISE_MANUAL' | 'REPROVADO'
  
  // Critérios de reprovação automática
  const temAlertaCritico = alertas.some(a => a.startsWith('CRÍTICO'))
  
  if (temAlertaCritico || percentual < 40) {
    status = 'REPROVADO'
  } else if (percentual >= 75) {
    status = 'APROVADO'
  } else {
    status = 'ANALISE_MANUAL'
  }
  
  return {
    pontuacaoTotal,
    pontuacaoMaxima,
    percentual,
    status,
    categorias: {
      compromisso: { pontos: compromisso, maximo: maxCompromisso },
      alinhamento: { pontos: alinhamento, maximo: maxAlinhamento },
      valores: { pontos: valores, maximo: maxValores },
      perfil: { pontos: perfil, maximo: maxPerfil },
    },
    alertas,
    destaques,
  }
}

/**
 * Gera um resumo textual para IA
 */
export function gerarResumoParaIA(scoring: ScoringResult): string {
  const linhas = [
    `STATUS: ${scoring.status}`,
    `PONTUAÇÃO: ${scoring.pontuacaoTotal}/${scoring.pontuacaoMaxima} (${scoring.percentual}%)`,
    '',
    'CATEGORIAS:',
    `- Compromisso: ${scoring.categorias.compromisso.pontos}/${scoring.categorias.compromisso.maximo}`,
    `- Alinhamento Espiritual: ${scoring.categorias.alinhamento.pontos}/${scoring.categorias.alinhamento.maximo}`,
    `- Valores e Ética: ${scoring.categorias.valores.pontos}/${scoring.categorias.valores.maximo}`,
    `- Perfil Comportamental: ${scoring.categorias.perfil.pontos}/${scoring.categorias.perfil.maximo}`,
  ]
  
  if (scoring.destaques.length > 0) {
    linhas.push('', 'DESTAQUES POSITIVOS:')
    scoring.destaques.forEach(d => linhas.push(`✓ ${d}`))
  }
  
  if (scoring.alertas.length > 0) {
    linhas.push('', 'ALERTAS:')
    scoring.alertas.forEach(a => linhas.push(`⚠ ${a}`))
  }
  
  return linhas.join('\n')
}
