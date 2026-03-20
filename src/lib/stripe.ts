import { loadStripe, Stripe } from '@stripe/stripe-js'

// Stripe instance singleton para o cliente
let stripePromise: Promise<Stripe | null> | null = null

export const getStripe = () => {
  if (!stripePromise) {
    const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
    if (!key) {
      console.error('Stripe publishable key não configurada')
      return null
    }
    stripePromise = loadStripe(key)
  }
  return stripePromise
}

// =============================================================================
// TAXA DE MATRÍCULA - Pago no momento da filiação
// =============================================================================
export const MATRICULA = {
  id: 'matricula',
  nome: 'Taxa de Matrícula Iniciática',
  preco: 497.00,
  descricao: 'Garante seu acesso ao curso de iniciação de 3 dias',
  beneficios: [
    'Acesso ao curso de iniciação (3 dias)',
    'Certificado de participação',
    'Acompanhamento durante o curso',
  ],
}

// =============================================================================
// MENSALIDADE - Somente após aprovação
// =============================================================================
export const MENSALIDADE = {
  mensal: {
    id: 'mensal',
    nome: 'Mensal',
    preco: 197.00,
    intervalo: 'mês',
    descricao: 'Pagamento mensal recorrente',
    beneficios: [
      'Acesso completo aos laboratórios',
      'Biblioteca de conhecimento hermético',
      'Meditações guiadas exclusivas',
      'Comunidade de membros',
      'Suporte prioritário',
    ],
  },
  anual: {
    id: 'anual',
    nome: 'Anual',
    preco: 1970.00, // 10 meses (2 meses grátis)
    precoMensal: 164.17, // valor equivalente por mês
    intervalo: 'ano',
    economia: '17%',
    economiaValor: 394.00, // 2 meses grátis
    descricao: 'Pague 10 meses e ganhe 12 meses de acesso',
    destaque: true,
    beneficios: [
      'Todos os benefícios do plano mensal',
      '2 meses grátis (pague 10, leve 12)',
      'Economia de R$ 394,00',
      'Acesso a rituais especiais',
      'Mentoria em grupo mensal',
      'Prioridade em eventos presenciais',
    ],
  },
} as const

export type MensalidadeId = keyof typeof MENSALIDADE

// Para compatibilidade com código existente
export const PLANOS = MENSALIDADE
export type PlanoId = MensalidadeId
