import { supabaseAdmin, Payment } from '@/lib/supabase'

export interface CreatePaymentInput {
  candidaturaId?: string
  tipo: 'matricula' | 'mensalidade'
  planoId: string
  planoNome: string
  valor: number
  stripeSessionId?: string
  clienteNome?: string
  clienteEmail?: string
  clienteCpf?: string
  metadata?: Record<string, unknown>
}

// Criar registro de pagamento
export async function createPayment(input: CreatePaymentInput): Promise<{ data: Payment | null; error: Error | null }> {
  try {
    const { data, error } = await supabaseAdmin
      .from('payments')
      .insert({
        candidatura_id: input.candidaturaId || null,
        tipo: input.tipo,
        plano_id: input.planoId,
        plano_nome: input.planoNome,
        valor: input.valor,
        moeda: 'BRL',
        stripe_session_id: input.stripeSessionId || null,
        status: 'pending',
        cliente_nome: input.clienteNome || null,
        cliente_email: input.clienteEmail || null,
        cliente_cpf: input.clienteCpf || null,
        metadata: input.metadata || null
      })
      .select()
      .single()

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao criar pagamento:', error)
    return { data: null, error: error as Error }
  }
}

// Atualizar status do pagamento
export async function updatePaymentStatus(
  stripeSessionId: string,
  status: 'pending' | 'processing' | 'succeeded' | 'failed' | 'canceled' | 'refunded',
  additionalData?: {
    stripePaymentIntentId?: string
    stripeCustomerId?: string
    stripeSubscriptionId?: string
    dataPagamento?: string
  }
): Promise<{ data: Payment | null; error: Error | null }> {
  try {
    const updateData: Record<string, unknown> = { status }
    
    if (additionalData) {
      if (additionalData.stripePaymentIntentId) {
        updateData.stripe_payment_intent_id = additionalData.stripePaymentIntentId
      }
      if (additionalData.stripeCustomerId) {
        updateData.stripe_customer_id = additionalData.stripeCustomerId
      }
      if (additionalData.stripeSubscriptionId) {
        updateData.stripe_subscription_id = additionalData.stripeSubscriptionId
      }
      if (additionalData.dataPagamento) {
        updateData.data_pagamento = additionalData.dataPagamento
      }
    }

    if (status === 'succeeded' && !updateData.data_pagamento) {
      updateData.data_pagamento = new Date().toISOString()
    }

    const { data, error } = await supabaseAdmin
      .from('payments')
      .update(updateData)
      .eq('stripe_session_id', stripeSessionId)
      .select()
      .single()

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao atualizar pagamento:', error)
    return { data: null, error: error as Error }
  }
}

// Buscar pagamento por session ID
export async function getPaymentBySessionId(sessionId: string): Promise<{ data: Payment | null; error: Error | null }> {
  try {
    const { data, error } = await supabaseAdmin
      .from('payments')
      .select('*')
      .eq('stripe_session_id', sessionId)
      .single()

    if (error && error.code !== 'PGRST116') throw error // PGRST116 = not found

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao buscar pagamento:', error)
    return { data: null, error: error as Error }
  }
}

// Listar pagamentos
export async function listPayments(filters?: {
  tipo?: 'matricula' | 'mensalidade'
  status?: string
  email?: string
}): Promise<{ data: Payment[] | null; error: Error | null }> {
  try {
    let query = supabaseAdmin
      .from('payments')
      .select('*')
      .order('created_at', { ascending: false })

    if (filters?.tipo) {
      query = query.eq('tipo', filters.tipo)
    }
    if (filters?.status) {
      query = query.eq('status', filters.status)
    }
    if (filters?.email) {
      query = query.eq('cliente_email', filters.email)
    }

    const { data, error } = await query

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao listar pagamentos:', error)
    return { data: null, error: error as Error }
  }
}

// Buscar pagamentos por email do cliente
export async function getPaymentsByEmail(email: string): Promise<{ data: Payment[] | null; error: Error | null }> {
  try {
    const { data, error } = await supabaseAdmin
      .from('payments')
      .select('*')
      .eq('cliente_email', email)
      .order('created_at', { ascending: false })

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao buscar pagamentos por email:', error)
    return { data: null, error: error as Error }
  }
}
