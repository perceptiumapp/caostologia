/**
 * Serviço de Upload de Arquivos
 * =============================
 * 
 * Upload de imagens para Supabase Storage
 */

import { supabaseAdmin } from '@/lib/supabase'

const BUCKET_NAME = 'avatars'

/**
 * Faz upload de uma foto de perfil para o Supabase Storage
 */
export async function uploadProfilePhoto(
  file: File,
  candidaturaId: string
): Promise<{ url: string | null; error: Error | null }> {
  try {
    // Gerar nome único para o arquivo
    const fileExt = file.name.split('.').pop()?.toLowerCase() || 'jpg'
    const fileName = `${candidaturaId}-${Date.now()}.${fileExt}`
    const filePath = `candidaturas/${fileName}`

    // Converter File para ArrayBuffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = new Uint8Array(arrayBuffer)

    // Upload para o Supabase Storage
    const { data, error } = await supabaseAdmin.storage
      .from(BUCKET_NAME)
      .upload(filePath, buffer, {
        contentType: file.type,
        upsert: true,
      })

    if (error) {
      console.error('❌ Erro ao fazer upload:', error)
      return { url: null, error: error as Error }
    }

    // Gerar URL pública
    const { data: urlData } = supabaseAdmin.storage
      .from(BUCKET_NAME)
      .getPublicUrl(data.path)

    console.log('✅ Foto enviada com sucesso:', urlData.publicUrl)
    return { url: urlData.publicUrl, error: null }
  } catch (error) {
    console.error('❌ Erro geral no upload:', error)
    return { url: null, error: error as Error }
  }
}

/**
 * Converte um File para base64
 */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = (error) => reject(error)
  })
}
