import { supabaseAdmin, Admin } from '@/lib/supabase'
import bcrypt from 'bcryptjs'

export interface AdminLoginResult {
  success: boolean
  admin?: Omit<Admin, 'senha_hash' | 'reset_token' | 'reset_token_expires'>
  error?: string
}

// Verificar credenciais do admin
export async function verifyAdminCredentials(
  email: string,
  senha: string
): Promise<AdminLoginResult> {
  try {
    // Buscar admin pelo email
    const { data, error: adminError } = await supabaseAdmin
      .from('admins')
      .select('*')
      .eq('email', email)
      .eq('ativo', true)
      .single()

    if (adminError || !data) {
      return { success: false, error: 'Credenciais inválidas' }
    }

    // Fazer cast para o tipo Admin
    const adminData = data as Admin

    // Verificar senha usando bcrypt no Node.js
    const senhaValida = await bcrypt.compare(senha, adminData.senha_hash)

    if (!senhaValida) {
      return { success: false, error: 'Credenciais inválidas' }
    }

    // Atualizar último acesso
    await supabaseAdmin
      .from('admins')
      .update({ ultimo_acesso: new Date().toISOString() })
      .eq('id', adminData.id)

    // Retornar admin sem campos sensíveis
    return { 
      success: true, 
      admin: {
        id: adminData.id,
        nome: adminData.nome,
        email: adminData.email,
        role: adminData.role,
        permissoes: adminData.permissoes,
        ativo: adminData.ativo,
        ultimo_acesso: adminData.ultimo_acesso,
        created_at: adminData.created_at,
        updated_at: adminData.updated_at
      }
    }
  } catch (error) {
    console.error('Erro inesperado ao verificar credenciais:', error)
    return { success: false, error: 'Erro interno do servidor' }
  }
}

// Buscar admin por email
export async function getAdminByEmail(email: string): Promise<{ data: Admin | null; error: Error | null }> {
  try {
    const { data, error } = await supabaseAdmin
      .from('admins')
      .select('*')
      .eq('email', email)
      .single()

    if (error && error.code !== 'PGRST116') throw error

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao buscar admin:', error)
    return { data: null, error: error as Error }
  }
}

// Buscar admin por ID
export async function getAdminById(id: string): Promise<{ data: Admin | null; error: Error | null }> {
  try {
    const { data, error } = await supabaseAdmin
      .from('admins')
      .select('*')
      .eq('id', id)
      .single()

    if (error && error.code !== 'PGRST116') throw error

    return { data, error: null }
  } catch (error) {
    console.error('Erro ao buscar admin:', error)
    return { data: null, error: error as Error }
  }
}

// Listar todos os admins
export async function listAdmins(): Promise<{ data: Admin[] | null; error: Error | null }> {
  try {
    const { data, error } = await supabaseAdmin
      .from('admins')
      .select('id, nome, email, role, permissoes, ativo, ultimo_acesso, created_at, updated_at')
      .order('created_at', { ascending: false })

    if (error) throw error

    return { data: data as Admin[], error: null }
  } catch (error) {
    console.error('Erro ao listar admins:', error)
    return { data: null, error: error as Error }
  }
}

// Atualizar último acesso do admin
export async function updateAdminLastAccess(id: string): Promise<void> {
  try {
    await supabaseAdmin
      .from('admins')
      .update({ ultimo_acesso: new Date().toISOString() })
      .eq('id', id)
  } catch (error) {
    console.error('Erro ao atualizar último acesso:', error)
  }
}
