/**
 * Sistema de Scoring para Avaliação de Candidaturas de Filiação
 * Caostologia
 */

export interface PerguntaScore {
  id: string
  pergunta: string
  categoria: 'dados_pessoais' | 'compromisso' | 'valores' | 'perfil'
  peso: number // 0-10
  respostas: {
    valor: string
    label: string
    score: number // 0-10 (10 = melhor resposta)
  }[]
}

export interface DadosPessoais {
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
  fotoPerfilUrl?: string
}

export interface RespostasCandidatura {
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
  comoConheceu?: string
  indicadoPor?: string
  cidadeIniciacao?: string
}

export interface CandidaturaCompleta {
  dadosPessoais: DadosPessoais
  respostas: RespostasCandidatura
  dataEnvio?: string
  candidaturaId?: string
}

export interface ResultadoScore {
  scoreTotal: number
  maxScorePossivel: number
  percentual: number
  classificacao: 'excelente' | 'bom' | 'regular' | 'atencao' | 'reprovado'
  corClassificacao: string
  detalhes: {
    perguntaId: string
    pergunta: string
    resposta: string
    respostaLabel: string
    score: number
    maxScore: number
    peso: number
  }[]
  alertas: string[]
}

// Definição de todas as perguntas com seus pesos e scores
export const PERGUNTAS_FILIACAO: PerguntaScore[] = [
  // === COMPROMISSO COM A ORDEM ===
  {
    id: 'disposicaoEstudar',
    pergunta: 'Estou verdadeiramente disposto a estudar e praticar mediante os estudos que me serão entregues?',
    categoria: 'compromisso',
    peso: 10,
    respostas: [
      { valor: 'totalmente', label: 'Sim, desejo aprofundar meu conhecimento e aplicá-lo na minha jornada pessoal.', score: 10 },
      { valor: 'parcialmente', label: 'Parcialmente, tenho interesse, mas ainda estou avaliando meu compromisso.', score: 5 },
      { valor: 'nao', label: 'Não, estou apenas curioso sobre a Ordem.', score: 0 },
    ],
  },
  {
    id: 'proponhoPraticar',
    pergunta: 'Proponho-me a colocar em prática os exercícios e lições sugeridas?',
    categoria: 'compromisso',
    peso: 10,
    respostas: [
      { valor: 'sim', label: 'Sim, estou comprometido a praticar e aplicar os ensinamentos no meu dia a dia.', score: 10 },
      { valor: 'parcialmente', label: 'Parcialmente, pretendo tentar, mas não sei se conseguirei seguir todas as práticas.', score: 5 },
      { valor: 'nao', label: 'Não, prefiro apenas estudar sem aplicação prática.', score: 0 },
    ],
  },
  {
    id: 'comprometoEstatutos',
    pergunta: 'Comprometo-me a observar os Estatutos, Manuais e outros documentos da Ordem?',
    categoria: 'compromisso',
    peso: 9,
    respostas: [
      { valor: 'sim', label: 'Sim, respeito e aceito as diretrizes como fundamentais para a minha jornada.', score: 10 },
      { valor: 'parcialmente', label: 'Parcialmente, leio e sigo o que faz sentido para mim, mas tenho questionamentos.', score: 4 },
      { valor: 'nao', label: 'Não, prefiro ter liberdade total sem normas rígidas.', score: 0 },
    ],
  },
  {
    id: 'compreendoConhecimento',
    pergunta: 'Compreendo que guardar e respeitar o conhecimento sagrado é um dever?',
    categoria: 'compromisso',
    peso: 9,
    respostas: [
      { valor: 'sim', label: 'Sim, entendo que esse conhecimento deve ser protegido e compartilhado apenas com os preparados.', score: 10 },
      { valor: 'parcialmente', label: 'Parcialmente, acredito que algumas informações podem ser abertas ao público.', score: 4 },
      { valor: 'nao', label: 'Não, acho que todo conhecimento deve ser livre para todos.', score: 0 },
    ],
  },
  {
    id: 'entendimentoTaxa',
    pergunta: 'Entendo que a taxa de matrícula iniciática é de R$ 497,00 e dá acesso aos 3 dias do primeiro curso?',
    categoria: 'compromisso',
    peso: 8,
    respostas: [
      { valor: 'sim', label: 'Sim, compreendo que este valor é necessário para a manutenção da Ordem.', score: 10 },
      { valor: 'parcialmente', label: 'Parcialmente, tenho dificuldades financeiras, mas gostaria de encontrar uma solução para pagar.', score: 6 },
    ],
  },

  // === VALORES E CRENÇAS ===
  {
    id: 'acreditaDeus',
    pergunta: 'Você acredita em Deus ou em um Ser Superior?',
    categoria: 'valores',
    peso: 8,
    respostas: [
      { valor: 'sim', label: 'Sim, acredito em uma força maior que rege o universo.', score: 10 },
      { valor: 'parcialmente', label: 'Parcialmente, não tenho certeza, mas estou aberto a explorar essa perspectiva.', score: 6 },
      { valor: 'nao', label: 'Não, sou cético em relação a qualquer conceito de divindade.', score: 2 },
    ],
  },
  {
    id: 'respeitaDiversidade',
    pergunta: 'Respeito pessoas de diferentes cor, raça, religião, sexo ou pensamentos?',
    categoria: 'valores',
    peso: 10,
    respostas: [
      { valor: 'sim', label: 'Sim, valorizo a diversidade e aprendo com diferentes perspectivas.', score: 10 },
      { valor: 'parcialmente', label: 'Parcialmente, tenho dificuldades com algumas diferenças, mas tento respeitar.', score: 4 },
      { valor: 'nao', label: 'Não, acredito que algumas crenças e estilos de vida estão errados.', score: 0 },
    ],
  },
  {
    id: 'respeitaLeis',
    pergunta: 'Respeito as leis do país em que vivo?',
    categoria: 'valores',
    peso: 9,
    respostas: [
      { valor: 'sim', label: 'Sim, compreendo a importância da ordem e da legalidade.', score: 10 },
      { valor: 'parcialmente', label: 'Parcialmente, geralmente sigo as leis, mas há exceções em que questiono.', score: 5 },
      { valor: 'nao', label: 'Não, acredito que as leis muitas vezes são injustas e não precisam ser seguidas.', score: 0 },
    ],
  },

  // === PERFIL COMPORTAMENTAL ===
  {
    id: 'reacaoDesafios',
    pergunta: 'Como você reage a desafios e obstáculos em sua vida?',
    categoria: 'perfil',
    peso: 7,
    respostas: [
      { valor: 'persisto', label: 'Persisto e busco aprender com as dificuldades.', score: 10 },
      { valor: 'analiso', label: 'Analiso a situação antes de agir.', score: 8 },
      { valor: 'evito', label: 'Tento evitar situações complicadas.', score: 3 },
    ],
  },
  {
    id: 'valorizaJornada',
    pergunta: 'O que você valoriza mais em sua jornada espiritual?',
    categoria: 'perfil',
    peso: 6,
    respostas: [
      { valor: 'autoconhecimento', label: 'Autoconhecimento e evolução pessoal.', score: 10 },
      { valor: 'tradicao', label: 'Tradição e rituais.', score: 8 },
      { valor: 'conexao', label: 'Conexão com o universo e energias superiores.', score: 9 },
    ],
  },
  {
    id: 'lidaInformacoes',
    pergunta: 'Como você lida com informações novas e desconhecidas?',
    categoria: 'perfil',
    peso: 7,
    respostas: [
      { valor: 'pesquiso', label: 'Pesquiso profundamente antes de tirar conclusões.', score: 10 },
      { valor: 'aceito', label: 'Aceito com mente aberta e me adapto.', score: 9 },
      { valor: 'resistencio', label: 'Tenho resistência inicial, mas avalio depois.', score: 5 },
    ],
  },
  {
    id: 'qualidadesIdentifica',
    pergunta: 'Qual dessas qualidades você mais se identifica?',
    categoria: 'perfil',
    peso: 5,
    respostas: [
      { valor: 'determinacao', label: 'Determinação e persistência.', score: 10 },
      { valor: 'paciencia', label: 'Paciência e reflexão.', score: 9 },
      { valor: 'criatividade', label: 'Criatividade e inovação.', score: 8 },
    ],
  },

  // === INFORMAÇÕES ADICIONAIS ===
  {
    id: 'dependentesMenores',
    pergunta: 'Possui dependentes menores?',
    categoria: 'dados_pessoais',
    peso: 2,
    respostas: [
      { valor: 'sim', label: 'Sim', score: 5 },
      { valor: 'nao', label: 'Não', score: 5 },
    ],
  },
  {
    id: 'ordemTradicional',
    pergunta: 'Você já esteve ou está vinculado a alguma Ordem Tradicional, Iniciática ou prática religiosa?',
    categoria: 'dados_pessoais',
    peso: 4,
    respostas: [
      { valor: 'sim', label: 'Sim', score: 7 },
      { valor: 'nao', label: 'Não', score: 5 },
    ],
  },
]

/**
 * Calcula o score de uma candidatura
 */
export function calcularScore(respostas: RespostasCandidatura): ResultadoScore {
  let scoreTotal = 0
  let maxScorePossivel = 0
  const detalhes: ResultadoScore['detalhes'] = []
  const alertas: string[] = []

  for (const pergunta of PERGUNTAS_FILIACAO) {
    const respostaValor = respostas[pergunta.id as keyof RespostasCandidatura]
    const respostaEncontrada = pergunta.respostas.find(r => r.valor === respostaValor)
    
    const scoreItem = respostaEncontrada ? respostaEncontrada.score : 0
    const scorePonderado = (scoreItem / 10) * pergunta.peso
    const maxScoreItem = pergunta.peso

    scoreTotal += scorePonderado
    maxScorePossivel += maxScoreItem

    detalhes.push({
      perguntaId: pergunta.id,
      pergunta: pergunta.pergunta,
      resposta: respostaValor || 'Não respondida',
      respostaLabel: respostaEncontrada?.label || 'Não respondida',
      score: scorePonderado,
      maxScore: maxScoreItem,
      peso: pergunta.peso,
    })

    // Verificar alertas críticos
    if (scoreItem === 0 && pergunta.peso >= 8) {
      alertas.push(`ALERTA: Resposta crítica negativa em "${pergunta.pergunta}"`)
    }
  }

  const percentual = Math.round((scoreTotal / maxScorePossivel) * 100)

  // Determinar classificação
  let classificacao: ResultadoScore['classificacao']
  let corClassificacao: string

  if (percentual >= 85) {
    classificacao = 'excelente'
    corClassificacao = '#22c55e' // green-500
  } else if (percentual >= 70) {
    classificacao = 'bom'
    corClassificacao = '#3b82f6' // blue-500
  } else if (percentual >= 55) {
    classificacao = 'regular'
    corClassificacao = '#eab308' // yellow-500
  } else if (percentual >= 40) {
    classificacao = 'atencao'
    corClassificacao = '#f97316' // orange-500
  } else {
    classificacao = 'reprovado'
    corClassificacao = '#ef4444' // red-500
  }

  return {
    scoreTotal: Math.round(scoreTotal * 10) / 10,
    maxScorePossivel,
    percentual,
    classificacao,
    corClassificacao,
    detalhes,
    alertas,
  }
}

/**
 * Retorna o texto da classificação
 */
export function getTextoClassificacao(classificacao: ResultadoScore['classificacao']): string {
  const textos: Record<ResultadoScore['classificacao'], string> = {
    excelente: 'EXCELENTE - Candidato altamente recomendado',
    bom: 'BOM - Candidato recomendado',
    regular: 'REGULAR - Candidato aceitável com ressalvas',
    atencao: 'ATENÇÃO - Requer análise aprofundada',
    reprovado: 'NÃO RECOMENDADO - Perfil incompatível',
  }
  return textos[classificacao]
}

/**
 * Formata data para exibição
 */
export function formatarData(data: string): string {
  if (!data) return 'Não informada'
  try {
    const [ano, mes, dia] = data.split('-')
    return `${dia}/${mes}/${ano}`
  } catch {
    return data
  }
}

/**
 * Mascara CPF para exibição parcial
 */
export function mascararCPF(cpf: string): string {
  if (!cpf) return 'Não informado'
  // Remove caracteres não numéricos
  const numeros = cpf.replace(/\D/g, '')
  if (numeros.length !== 11) return cpf
  return `${numeros.substring(0, 3)}.***.***.${numeros.substring(9)}`
}
