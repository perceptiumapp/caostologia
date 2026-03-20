import { createClient } from '@supabase/supabase-js'

// Variáveis de ambiente com valores padrão para evitar erros durante o build
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key'
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder-service-key'

// Tipos para as tabelas do banco de dados
export interface Candidatura {
  id: string
  candidatura_id: string
  status: 'pendente' | 'aprovado' | 'rejeitado'
  nome: string
  ultimo_nome: string
  email: string
  telefone: string
  cpf: string
  data_nascimento: string
  cidade_iniciacao: string
  endereco: string
  complemento: string | null
  cidade: string
  estado: string
  cep: string
  foto_perfil_url: string | null
  aceita_lgpd: boolean
  data_envio: string
  data_aprovacao: string | null
  data_rejeicao: string | null
  aprovado_por: string | null
  created_at: string
  updated_at: string
}

export interface CandidaturaRespostas {
  id: string
  candidatura_id: string
  dependentes_menores: string
  ordem_tradicional: string
  ordem_tradicional_quais: string | null
  disposicao_estudar: string
  proponho_praticar: string
  acredita_deus: string
  respeita_diversidade: string
  respeita_leis: string
  comprometo_estatutos: string
  compreendo_conhecimento: string
  entendimento_taxa: string
  reacao_desafios: string
  valoriza_jornada: string
  lida_informacoes: string
  qualidades_identifica: string
  como_conheceu: string | null
  indicado_por: string | null
  created_at: string
}

export interface CandidaturaScoring {
  id: string
  candidatura_id: string
  pontuacao_total: number
  pontuacao_maxima: number
  percentual: number
  status: 'APROVADO' | 'EM_ANALISE' | 'REPROVADO'
  detalhes_perguntas: Record<string, unknown> | null
  created_at: string
}

export interface ContactMessage {
  id: string
  nome: string
  email: string
  assunto: string
  mensagem: string
  status: 'novo' | 'lido' | 'respondido' | 'arquivado'
  respondido_por: string | null
  resposta: string | null
  data_resposta: string | null
  ip_address: string | null
  user_agent: string | null
  created_at: string
  updated_at: string
}

export interface Payment {
  id: string
  candidatura_id: string | null
  tipo: 'matricula' | 'mensalidade'
  plano_id: string
  plano_nome: string
  valor: number
  moeda: string
  stripe_session_id: string | null
  stripe_payment_intent_id: string | null
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  status: 'pending' | 'processing' | 'succeeded' | 'failed' | 'canceled' | 'refunded'
  cliente_nome: string | null
  cliente_email: string | null
  cliente_cpf: string | null
  metadata: Record<string, unknown> | null
  data_pagamento: string | null
  created_at: string
  updated_at: string
}

export interface Admin {
  id: string
  nome: string
  email: string
  senha_hash: string
  role: 'super_admin' | 'admin' | 'moderator'
  permissoes: string[]
  ativo: boolean
  ultimo_acesso: string | null
  reset_token: string | null
  reset_token_expires: string | null
  created_at: string
  updated_at: string
}

export interface AuditLog {
  id: string
  admin_id: string | null
  admin_email: string | null
  action: string
  entity_type: string
  entity_id: string | null
  old_values: Record<string, unknown> | null
  new_values: Record<string, unknown> | null
  description: string | null
  ip_address: string | null
  user_agent: string | null
  created_at: string
}

export interface EmailLog {
  id: string
  to_email: string
  to_name: string | null
  from_email: string
  from_name: string | null
  subject: string
  template: string | null
  body_preview: string | null
  candidatura_id: string | null
  contact_message_id: string | null
  status: 'pending' | 'sent' | 'delivered' | 'failed' | 'bounced'
  error_message: string | null
  provider: string | null
  provider_message_id: string | null
  sent_at: string | null
  delivered_at: string | null
  created_at: string
}

export interface Image {
  id: string
  titulo: string | null
  descricao: string | null
  url: string
  storage_path: string
  bucket: string
  categoria: string
  alt_text: string | null
  largura: number | null
  altura: number | null
  tamanho_bytes: number | null
  mime_type: string | null
  ordem: number
  ativo: boolean
  uploaded_by: string | null
  created_at: string
  updated_at: string
}

export interface FundadorContent {
  id: string
  nome: string
  titulo: string
  foto_principal_url: string | null
  foto_secundaria_url: string | null
  foto_cesh_url: string | null
  introducao: string | null
  origem_formacao: string | null
  processamento_mental: string | null
  producao_intelectual: string | null
  escolas_misterio: string | null
  dor_proposito: string | null
  caostologia: string | null
  cesh: string | null
  obra_continuidade: string | null
  principio_orientador: string | null
  citacao_destaque: string | null
  ativo: boolean
  updated_by: string | null
  created_at: string
  updated_at: string
}

// Tipo Database simplificado
export type Database = {
  public: {
    Tables: {
      candidaturas: { Row: Candidatura }
      candidatura_respostas: { Row: CandidaturaRespostas }
      candidatura_scoring: { Row: CandidaturaScoring }
      contact_messages: { Row: ContactMessage }
      payments: { Row: Payment }
      admins: { Row: Admin }
      audit_logs: { Row: AuditLog }
      email_logs: { Row: EmailLog }
      fundador_content: { Row: FundadorContent }
      images: { Row: Image }
    }
  }
}

// Cliente público (para uso no browser - respeita RLS)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Cliente admin (para uso no servidor - bypass RLS)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

// Helper para obter o cliente correto baseado no contexto
export function getSupabaseClient(isServer = false) {
  return isServer ? supabaseAdmin : supabase
}
