/**
 * API Route: Video Individual
 * GET /api/videos/[id] - Busca video por ID
 * PUT /api/videos/[id] - Atualiza video
 * DELETE /api/videos/[id] - Remove video
 */

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { verifyAdminPassword } from '@/lib/admin-auth-helper'

export const dynamic = 'force-dynamic'
export const revalidate = 0

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

function getSupabaseAdmin() {
  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false }
  })
}

function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/shorts\/([^&\n?#]+)/,
  ]
  
  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match) return match[1]
  }
  return null
}

// GET - Buscar video por ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = getSupabaseAdmin()
    
    const { data, error } = await supabase
      .from('videos')
      .select('*')
      .eq('id', params.id)
      .single()

    if (error || !data) {
      return NextResponse.json(
        { success: false, error: 'Video nao encontrado' },
        { status: 404 }
      )
    }

    // Buscar videos relacionados (mesma categoria, exceto o atual)
    const { data: relacionados } = await supabase
      .from('videos')
      .select('*')
      .eq('ativo', true)
      .eq('categoria', data.categoria)
      .neq('id', params.id)
      .order('ordem', { ascending: true })
      .limit(5)

    return NextResponse.json({
      success: true,
      video: data,
      relacionados: relacionados || []
    })
  } catch (error) {
    console.error('Erro ao buscar video:', error)
    return NextResponse.json({ success: false, error: 'Erro interno' }, { status: 500 })
  }
}

// PUT - Atualizar video
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const autorizado = await verifyAdminPassword(request.headers.get('authorization'))
    if (!autorizado) {
      return NextResponse.json({ success: false, error: 'Nao autorizado' }, { status: 401 })
    }

    const body = await request.json()
    const supabase = getSupabaseAdmin()

    // Preparar dados para update
    const updateData: Record<string, unknown> = {}
    
    if (body.titulo !== undefined) updateData.titulo = body.titulo
    if (body.descricao !== undefined) updateData.descricao = body.descricao
    if (body.descricao_completa !== undefined) updateData.descricao_completa = body.descricao_completa
    if (body.categoria !== undefined) updateData.categoria = body.categoria
    if (body.duracao !== undefined) updateData.duracao = body.duracao
    if (body.ordem !== undefined) updateData.ordem = body.ordem
    if (body.destaque !== undefined) updateData.destaque = body.destaque
    if (body.ativo !== undefined) updateData.ativo = body.ativo
    
    // Se URL mudou, atualizar ID e thumbnail
    if (body.youtube_url !== undefined) {
      updateData.youtube_url = body.youtube_url
      const youtubeId = extractYouTubeId(body.youtube_url)
      updateData.youtube_id = youtubeId
      updateData.thumbnail_url = youtubeId 
        ? `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`
        : null
    }

    const { data, error } = await supabase
      .from('videos')
      .update(updateData)
      .eq('id', params.id)
      .select()
      .single()

    if (error) {
      console.error('Erro ao atualizar video:', error)
      return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, video: data })
  } catch (error) {
    console.error('Erro ao atualizar video:', error)
    return NextResponse.json({ success: false, error: 'Erro interno' }, { status: 500 })
  }
}

// DELETE - Remover video
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const autorizado = await verifyAdminPassword(request.headers.get('authorization'))
    if (!autorizado) {
      return NextResponse.json({ success: false, error: 'Nao autorizado' }, { status: 401 })
    }

    const supabase = getSupabaseAdmin()

    const { error } = await supabase
      .from('videos')
      .delete()
      .eq('id', params.id)

    if (error) {
      console.error('Erro ao deletar video:', error)
      return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Erro ao deletar video:', error)
    return NextResponse.json({ success: false, error: 'Erro interno' }, { status: 500 })
  }
}
