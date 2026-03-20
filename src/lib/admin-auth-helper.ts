/**
 * Helper para verificar autenticação admin via Bearer token (senha)
 * Verifica a senha contra os hashes bcrypt dos admins ativos no banco
 */

import { supabaseAdmin } from '@/lib/supabase'
import bcrypt from 'bcryptjs'

export async function verifyAdminPassword(authHeader: string | null): Promise<boolean> {
  const senha = authHeader?.replace('Bearer ', '')
  if (!senha) return false

  const { data: admins } = await supabaseAdmin
    .from('admins')
    .select('senha_hash')
    .eq('ativo', true)

  if (!admins) return false

  for (const admin of admins) {
    if (await bcrypt.compare(senha, admin.senha_hash)) {
      return true
    }
  }

  return false
}
