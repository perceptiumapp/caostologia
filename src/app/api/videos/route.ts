/**
 * API Route: Videos/Palestras
 * GET /api/videos - Lista todos os videos
 * POST /api/videos - Cria novo video (admin)
 */

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { verifyAdminPassword } from '@/lib/admin-auth-helper'

export const dynamic = 'force-dynamic'
export const revalidate = 0

// Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

function getSupabaseAdmin() {
  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false }
  })
}

// Extrair ID do YouTube da URL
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

// GET - Lista videos
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const destaque = searchParams.get('destaque')
    const limit = searchParams.get('limit')
    const all = searchParams.get('all') // Para admin ver todos

    const supabase = getSupabaseAdmin()
    
    let query = supabase
      .from('videos')
      .select('*')
      .order('ordem', { ascending: true })

    // Filtrar apenas ativos (exceto para admin com all=true)
    if (all !== 'true') {
      query = query.eq('ativo', true)
    }

    // Filtrar destaques
    if (destaque === 'true') {
      query = query.eq('destaque', true)
    }

    // Limitar resultados
    if (limit) {
      query = query.limit(parseInt(limit))
    }

    const { data, error } = await query

    if (error) {
      console.error('Erro ao buscar videos:', error)
      return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, videos: data || [] })
  } catch (error) {
    console.error('Erro na API de videos:', error)
    return NextResponse.json({ success: false, error: 'Erro interno' }, { status: 500 })
  }
}

// POST - Criar video
export async function POST(request: NextRequest) {
  try {
    // Verificar autenticacao
    const autorizado = await verifyAdminPassword(request.headers.get('authorization'))
    if (!autorizado) {
      return NextResponse.json({ success: false, error: 'Nao autorizado' }, { status: 401 })
    }

    const body = await request.json()

    if (!body.titulo || !body.youtube_url) {
      return NextResponse.json(
        { success: false, error: 'Titulo e URL do YouTube sao obrigatorios' },
        { status: 400 }
      )
    }

    // Extrair ID do YouTube
    const youtubeId = extractYouTubeId(body.youtube_url)
    
    // Gerar thumbnail automaticamente
    const thumbnailUrl = youtubeId 
      ? `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`
      : null

    const supabase = getSupabaseAdmin()

    const { data, error } = await supabase
      .from('videos')
      .insert({
        titulo: body.titulo,
        descricao: body.descricao || '',
        descricao_completa: body.descricao_completa || body.descricao || '',
        youtube_url: body.youtube_url,
        youtube_id: youtubeId,
        thumbnail_url: thumbnailUrl,
        categoria: body.categoria || 'palestra',
        duracao: body.duracao || '',
        ordem: body.ordem || 0,
        destaque: body.destaque || false,
        ativo: body.ativo !== false,
      })
      .select()
      .single()

    if (error) {
      console.error('Erro ao criar video:', error)
      return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, video: data })
  } catch (error) {
    console.error('Erro ao criar video:', error)
    return NextResponse.json({ success: false, error: 'Erro interno' }, { status: 500 })
  }
}
