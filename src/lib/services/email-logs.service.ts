import { supabaseAdmin, EmailLog } from '@/lib/supabase'

export interface CreateEmailLogInput {
  toEmail: string
  toName?: string
  fromEmail: string
  fromName?: string
  subject: string
  template?: string
  bodyPreview?: string
  candidaturaId?: string
  contactMessageId?: string
  status?: 'pending' | 'sent' | 'delivered' | 'failed' | 'bounced'
  provider?: string
}

// Criar log de email
export async function createEmailLog(input: CreateEmailLogInput): Promise<{ data: EmailLog | null; error: Error | null }> {
  try {
    const { data, error } = await supabaseAdmin
      .from('email_logs')
      .insert({
        to_email: input.toEmail,
        to_name: input.toName || null,
        from_email: input.fromEmail,
        from_name: input.fromName || null,
        subject: input.subject,
        template: input.template || null,
        body_preview: input.bodyPreview || null,
        candidatura_id: input.candidaturaId || null,
        contact_message_id: input.contactMessageId || null,
        status: input.status || 'pending',
        provider: input.provider || 'smtp'
      })
      .select()
      .single()

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao criar log de email:', error)
    return { data: null, error: error as Error }
  }
}

// Atualizar status do email
export async function updateEmailLogStatus(
  id: string,
  status: 'pending' | 'sent' | 'delivered' | 'failed' | 'bounced',
  options?: {
    errorMessage?: string
    providerMessageId?: string
    sentAt?: string
    deliveredAt?: string
  }
): Promise<{ data: EmailLog | null; error: Error | null }> {
  try {
    const updateData: Record<string, unknown> = { status }
    
    if (options?.errorMessage) updateData.error_message = options.errorMessage
    if (options?.providerMessageId) updateData.provider_message_id = options.providerMessageId
    if (options?.sentAt) updateData.sent_at = options.sentAt
    if (options?.deliveredAt) updateData.delivered_at = options.deliveredAt

    if (status === 'sent' && !updateData.sent_at) {
      updateData.sent_at = new Date().toISOString()
    }

    const { data, error } = await supabaseAdmin
      .from('email_logs')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao atualizar log de email:', error)
    return { data: null, error: error as Error }
  }
}

// Listar logs de email
export async function listEmailLogs(filters?: {
  toEmail?: string
  status?: string
  template?: string
  candidaturaId?: string
}): Promise<{ data: EmailLog[] | null; error: Error | null }> {
  try {
    let query = supabaseAdmin
      .from('email_logs')
      .select('*')
      .order('created_at', { ascending: false })

    if (filters?.toEmail) query = query.eq('to_email', filters.toEmail)
    if (filters?.status) query = query.eq('status', filters.status)
    if (filters?.template) query = query.eq('template', filters.template)
    if (filters?.candidaturaId) query = query.eq('candidatura_id', filters.candidaturaId)

    const { data, error } = await query

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao listar logs de email:', error)
    return { data: null, error: error as Error }
  }
}
