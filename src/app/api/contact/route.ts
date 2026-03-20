import { NextRequest, NextResponse } from 'next/server'
import { enviarEmailsContato } from '@/lib/email-service'
import { supabaseAdmin } from '@/lib/supabase'

interface ContactPayload {
  nome: string
  email: string
  assunto: string
  mensagem: string
}

function validateContact(body: unknown): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  
  if (!body || typeof body !== 'object') {
    return { valid: false, errors: ['Payload inválido'] }
  }

  const data = body as Partial<ContactPayload>

  if (!data.nome || data.nome.length < 2) {
    errors.push('Nome é obrigatório')
  }
  if (!data.email || !data.email.includes('@')) {
    errors.push('Email inválido')
  }
  if (!data.assunto || data.assunto.length < 3) {
    errors.push('Assunto é obrigatório')
  }
  if (!data.mensagem || data.mensagem.length < 10) {
    errors.push('Mensagem deve ter pelo menos 10 caracteres')
  }

  return { valid: errors.length === 0, errors }
}

/**
 * POST /api/contact
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const validation = validateContact(body)

    if (!validation.valid) {
      return NextResponse.json(
        {
          success: false,
          error: 'Dados inválidos',
          message: validation.errors.join(', '),
        },
        { status: 400 }
      )
    }

    const data = body as ContactPayload

    console.log('📨 Nova mensagem de contato recebida')
    console.log('De:', data.nome, '<' + data.email + '>')
    console.log('Assunto:', data.assunto)

    // Salvar no Supabase
    try {
      const { data: mensagemSalva, error: dbError } = await supabaseAdmin
        .from('contact_messages')
        .insert({
          nome: data.nome,
          email: data.email,
          assunto: data.assunto,
          mensagem: data.mensagem,
          status: 'novo',
          ip_address: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || null,
          user_agent: request.headers.get('user-agent') || null,
        })
        .select()
        .single()

      if (dbError) {
        console.error('⚠️ Erro ao salvar no Supabase:', dbError)
      } else {
        console.log('✅ Mensagem salva no Supabase:', mensagemSalva.id)
      }
    } catch (dbError) {
      console.error('⚠️ Erro ao salvar mensagem:', dbError)
      // Continua mesmo se falhar no banco
    }

    // Enviar emails
    const resultadoEmail = await enviarEmailsContato({
      nome: data.nome,
      email: data.email,
      assunto: data.assunto,
      mensagem: data.mensagem,
    })

    if (!resultadoEmail.success) {
      console.warn('⚠️ Erro ao enviar emails:', resultadoEmail.error)
      
      return NextResponse.json(
        {
          success: true, // Mensagem foi salva, mesmo sem email
          message: 'Mensagem recebida, mas houve um problema no envio de emails. Entraremos em contato em breve.',
          warning: 'Email não enviado',
        },
        { status: 200 }
      )
    }

    console.log('✅ Emails enviados com sucesso!')

    return NextResponse.json(
      {
        success: true,
        message: 'Mensagem enviada com sucesso! Você receberá uma confirmação no seu email.',
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('❌ Erro ao processar contato:', error)

    return NextResponse.json(
      {
        success: false,
        error: 'Erro interno',
        message: 'Não foi possível enviar a mensagem. Tente novamente ou entre em contato por email.',
      },
      { status: 500 }
    )
  }
}
