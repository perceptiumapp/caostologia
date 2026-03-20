import { supabaseAdmin, AuditLog } from '@/lib/supabase'

export interface CreateAuditLogInput {
  adminId?: string
  adminEmail?: string
  action: string
  entityType: string
  entityId?: string
  oldValues?: Record<string, unknown>
  newValues?: Record<string, unknown>
  description?: string
  ipAddress?: string
  userAgent?: string
}

// Criar log de auditoria
export async function createAuditLog(input: CreateAuditLogInput): Promise<{ data: AuditLog | null; error: Error | null }> {
  try {
    const { data, error } = await supabaseAdmin
      .from('audit_logs')
      .insert({
        admin_id: input.adminId || null,
        admin_email: input.adminEmail || null,
        action: input.action,
        entity_type: input.entityType,
        entity_id: input.entityId || null,
        old_values: input.oldValues || null,
        new_values: input.newValues || null,
        description: input.description || null,
        ip_address: input.ipAddress || null,
        user_agent: input.userAgent || null
      })
      .select()
      .single()

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao criar log de auditoria:', error)
    return { data: null, error: error as Error }
  }
}

// Listar logs de auditoria
export async function listAuditLogs(filters?: {
  adminId?: string
  action?: string
  entityType?: string
  entityId?: string
  startDate?: string
  endDate?: string
}): Promise<{ data: AuditLog[] | null; error: Error | null }> {
  try {
    let query = supabaseAdmin
      .from('audit_logs')
      .select('*')
      .order('created_at', { ascending: false })

    if (filters?.adminId) query = query.eq('admin_id', filters.adminId)
    if (filters?.action) query = query.eq('action', filters.action)
    if (filters?.entityType) query = query.eq('entity_type', filters.entityType)
    if (filters?.entityId) query = query.eq('entity_id', filters.entityId)
    if (filters?.startDate) query = query.gte('created_at', filters.startDate)
    if (filters?.endDate) query = query.lte('created_at', filters.endDate)

    const { data, error } = await query.limit(100)

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao listar logs de auditoria:', error)
    return { data: null, error: error as Error }
  }
}

// Actions pré-definidas para padronização
export const AuditActions = {
  // Candidaturas
  CANDIDATURA_CREATED: 'candidatura.created',
  CANDIDATURA_APPROVED: 'candidatura.approved',
  CANDIDATURA_REJECTED: 'candidatura.rejected',
  CANDIDATURA_VIEWED: 'candidatura.viewed',
  
  // Contato
  CONTACT_MESSAGE_CREATED: 'contact.created',
  CONTACT_MESSAGE_READ: 'contact.read',
  CONTACT_MESSAGE_REPLIED: 'contact.replied',
  
  // Pagamentos
  PAYMENT_CREATED: 'payment.created',
  PAYMENT_SUCCEEDED: 'payment.succeeded',
  PAYMENT_FAILED: 'payment.failed',
  PAYMENT_REFUNDED: 'payment.refunded',
  
  // Admin
  ADMIN_LOGIN: 'admin.login',
  ADMIN_LOGOUT: 'admin.logout',
  ADMIN_ACTION: 'admin.action',
  
  // Uploads
  IMAGE_UPLOADED: 'image.uploaded',
  IMAGE_DELETED: 'image.deleted'
} as const

export type AuditAction = typeof AuditActions[keyof typeof AuditActions]
