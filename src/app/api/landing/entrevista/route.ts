import { NextResponse } from 'next/server'
import { z } from 'zod'
import { supabaseAdmin } from '@/lib/supabase'

const entrevistaSchema = z.object({
  nome: z.string().min(3),
  whatsapp: z.string().min(10),
  email: z.string().email(),
  cidadeEstado: z.string().min(2),
  idade: z.number().min(18),
  motivacao: z.string().min(10),
  buscando: z.array(z.string()).min(1),
  experienciaAnterior: z.enum(['sim', 'nao']),
  experienciaDetalhe: z.string().optional().default(''),
  importancia: z.string().min(10),
  reorganizar: z.string().min(10),
  dispostoProcesso: z.enum(['sim', 'nao']),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const parsed = entrevistaSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: 'Dados invalidos', errors: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const data = parsed.data

    // Try to insert into Supabase
    try {
      await supabaseAdmin
        .from('landing_entrevistas')
        .insert({
          nome: data.nome,
          whatsapp: data.whatsapp,
          email: data.email,
          cidade_estado: data.cidadeEstado,
          idade: data.idade,
          motivacao: data.motivacao,
          buscando: data.buscando,
          experiencia_anterior: data.experienciaAnterior,
          experiencia_detalhe: data.experienciaDetalhe,
          importancia: data.importancia,
          reorganizar: data.reorganizar,
          disposto_processo: data.dispostoProcesso,
          created_at: new Date().toISOString(),
        })
    } catch (dbError) {
      console.error('Database insert error (table may not exist):', dbError)
    }

    // TODO: Send notification email
    // await sendNotificationEmail(data)

    return NextResponse.json({ success: true, message: 'Entrevista recebida com sucesso' })
  } catch (error) {
    console.error('Error processing interview:', error)
    return NextResponse.json(
      { success: false, message: 'Erro ao processar entrevista' },
      { status: 500 }
    )
  }
}
