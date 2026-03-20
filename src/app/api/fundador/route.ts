import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { verifyAdminPassword } from '@/lib/admin-auth-helper'

// Desabilitar cache para sempre buscar dados frescos
export const dynamic = 'force-dynamic'
export const revalidate = 0

// GET - Buscar conteúdo do fundador
export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from('fundador_content')
      .select('*')
      .eq('ativo', true)
      .single()

    if (error) {
      // Se não encontrar, retorna null (usará conteúdo padrão)
      if (error.code === 'PGRST116') {
        return NextResponse.json(null)
      }
      throw error
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Erro ao buscar conteúdo do fundador:', error)
    return NextResponse.json(null)
  }
}

// PUT - Atualizar conteúdo do fundador (apenas admin)
export async function PUT(request: Request) {
  try {
    // Verificar autenticação
    const autorizado = await verifyAdminPassword(request.headers.get('authorization'))
    if (!autorizado) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const body = await request.json()

    // Verificar se já existe registro
    const { data: existing } = await supabaseAdmin
      .from('fundador_content')
      .select('id')
      .eq('ativo', true)
      .single()

    if (existing) {
      // Atualizar registro existente
      const { data, error } = await supabaseAdmin
        .from('fundador_content')
        .update({
          ...body,
          updated_at: new Date().toISOString()
        })
        .eq('id', existing.id)
        .select()
        .single()

      if (error) throw error
      return NextResponse.json({ success: true, data })
    } else {
      // Criar novo registro
      const { data, error } = await supabaseAdmin
        .from('fundador_content')
        .insert(body)
        .select()
        .single()

      if (error) throw error
      return NextResponse.json({ success: true, data })
    }
  } catch (error) {
    console.error('Erro ao atualizar conteúdo do fundador:', error)
    return NextResponse.json(
      { error: 'Erro ao atualizar conteúdo' },
      { status: 500 }
    )
  }
}
