import { supabaseAdmin, ContactMessage } from '@/lib/supabase'

export interface CreateContactInput {
  nome: string
  email: string
  assunto: string
  mensagem: string
  ipAddress?: string
  userAgent?: string
}

// Criar nova mensagem de contato
export async function createContactMessage(input: CreateContactInput): Promise<{ data: ContactMessage | null; error: Error | null }> {
  try {
    const { data, error } = await supabaseAdmin
      .from('contact_messages')
      .insert({
        nome: input.nome,
        email: input.email,
        assunto: input.assunto,
        mensagem: input.mensagem,
        status: 'novo',
        ip_address: input.ipAddress || null,
        user_agent: input.userAgent || null
      })
      .select()
      .single()

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao criar mensagem de contato:', error)
    return { data: null, error: error as Error }
  }
}

// Listar mensagens de contato
export async function listContactMessages(status?: string): Promise<{ data: ContactMessage[] | null; error: Error | null }> {
  try {
    let query = supabaseAdmin
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })

    if (status) {
      query = query.eq('status', status)
    }

    const { data, error } = await query

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao listar mensagens:', error)
    return { data: null, error: error as Error }
  }
}

// Atualizar status da mensagem
export async function updateContactMessageStatus(
  id: string,
  status: 'novo' | 'lido' | 'respondido' | 'arquivado',
  resposta?: string,
  respondidoPor?: string
): Promise<{ data: ContactMessage | null; error: Error | null }> {
  try {
    const updateData: Record<string, unknown> = { status }
    
    if (resposta) {
      updateData.resposta = resposta
      updateData.data_resposta = new Date().toISOString()
    }
    
    if (respondidoPor) {
      updateData.respondido_por = respondidoPor
    }

    const { data, error } = await supabaseAdmin
      .from('contact_messages')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao atualizar mensagem:', error)
    return { data: null, error: error as Error }
  }
}

// Buscar mensagem por ID
export async function getContactMessageById(id: string): Promise<{ data: ContactMessage | null; error: Error | null }> {
  try {
    const { data, error } = await supabaseAdmin
      .from('contact_messages')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao buscar mensagem:', error)
    return { data: null, error: error as Error }
  }
}
