/**
 * API Route: Upload de Imagens (Admin)
 * POST /api/admin/upload
 * Salva imagens no Supabase Storage
 */

import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { verifyAdminPassword } from '@/lib/admin-auth-helper'

const BUCKET_NAME = 'images'

export async function POST(request: NextRequest) {
  try {
    // Verificar autenticacao
    const autorizado = await verifyAdminPassword(request.headers.get('authorization'))
    if (!autorizado) {
      return NextResponse.json(
        { success: false, error: 'Nao autorizado' },
        { status: 401 }
      )
    }

    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const imagePath = formData.get('path') as string | null

    if (!file || !imagePath) {
      return NextResponse.json(
        { success: false, error: 'Arquivo e caminho sao obrigatorios' },
        { status: 400 }
      )
    }

    // Validar tipo de arquivo
    if (!file.type.startsWith('image/')) {
      return NextResponse.json(
        { success: false, error: 'Apenas imagens sao permitidas' },
        { status: 400 }
      )
    }

    // Validar tamanho (max 10MB)
    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      return NextResponse.json(
        { success: false, error: 'Arquivo muito grande (maximo 10MB)' },
        { status: 400 }
      )
    }

    // Converter para buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = new Uint8Array(arrayBuffer)

    // Limpar o caminho (remover / inicial e /images/ se presente)
    const storagePath = imagePath.replace(/^\/+/, '').replace(/^images\//, '')
    
    // Upload para Supabase Storage
    const { error: uploadError } = await supabaseAdmin.storage
      .from(BUCKET_NAME)
      .upload(storagePath, buffer, {
        contentType: file.type,
        upsert: true,
      })

    if (uploadError) {
      console.error('Erro no upload Supabase:', uploadError)
      
      // Se o bucket nao existir, criar
      if (uploadError.message.includes('not found') || uploadError.message.includes('Bucket')) {
        const { data: buckets } = await supabaseAdmin.storage.listBuckets()
        const bucketExists = buckets?.some(b => b.id === BUCKET_NAME)
        
        if (!bucketExists) {
          const { error: createError } = await supabaseAdmin.storage.createBucket(BUCKET_NAME, {
            public: true,
            fileSizeLimit: 10 * 1024 * 1024,
            allowedMimeTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
          })
          
          if (createError) {
            console.error('Erro ao criar bucket:', createError)
            return NextResponse.json(
              { success: false, error: 'Erro ao configurar storage' },
              { status: 500 }
            )
          }
          
          // Tentar upload novamente
          const { error: retryError } = await supabaseAdmin.storage
            .from(BUCKET_NAME)
            .upload(storagePath, buffer, {
              contentType: file.type,
              upsert: true,
            })
          
          if (retryError) {
            console.error('Erro no upload apos criar bucket:', retryError)
            return NextResponse.json(
              { success: false, error: 'Erro ao salvar imagem' },
              { status: 500 }
            )
          }
        }
      } else {
        return NextResponse.json(
          { success: false, error: `Erro ao salvar: ${uploadError.message}` },
          { status: 500 }
        )
      }
    }

    // Gerar URL publica
    const { data: urlData } = supabaseAdmin.storage
      .from(BUCKET_NAME)
      .getPublicUrl(storagePath)

    console.log('Imagem salva:', urlData.publicUrl)

    return NextResponse.json({
      success: true,
      message: 'Imagem salva com sucesso',
      data: {
        path: imagePath,
        storagePath: storagePath,
        url: urlData.publicUrl,
        size: file.size,
        type: file.type,
      },
    })
  } catch (error) {
    console.error('Erro ao fazer upload:', error)
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: '/api/admin/upload',
    method: 'POST',
    description: 'Upload de imagens para o Supabase Storage',
    headers: {
      Authorization: 'Bearer <senha>',
      'Content-Type': 'multipart/form-data',
    },
    body: {
      file: 'Arquivo de imagem',
      path: 'Caminho onde salvar (ex: /images/home/hero.jpg)',
    },
    storage: 'Supabase Storage',
    bucket: BUCKET_NAME,
  })
}
