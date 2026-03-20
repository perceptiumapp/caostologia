import { NextRequest, NextResponse } from 'next/server'
import { enviarEmailBoasVindas } from '@/lib/email-service'

/**
 * POST /api/candidatura/aprovar
 * Aprova uma entrevista e envia email de boas-vindas
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { candidaturaId, nome, email } = body

    if (!candidaturaId || !nome || !email) {
      return NextResponse.json(
        { error: 'Dados incompletos. Necessário: candidaturaId, nome, email' },
        { status: 400 }
      )
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Email inválido' },
        { status: 400 }
      )
    }

    // TODO: Em produção, atualizar status no banco de dados
    // await db.candidatura.update({ where: { id: candidaturaId }, data: { status: 'APROVADO' } })

    // Enviar email de boas-vindas
    console.log('Iniciando envio de email de boas-vindas...')
    const resultadoEmail = await enviarEmailBoasVindas({
      nome,
      email,
      candidaturaId,
    })
    console.log('Resultado do envio:', resultadoEmail)

    // Determinar mensagem baseada no resultado
    let mensagem: string
    if (resultadoEmail.success) {
      mensagem = `Entrevista ${candidaturaId} aprovada. Email de boas-vindas enviado para ${email}.`
    } else if (!resultadoEmail.smtpConfigured) {
      mensagem = `Entrevista ${candidaturaId} aprovada. (SMTP não configurado - configure no .env.local)`
    } else {
      mensagem = `Entrevista ${candidaturaId} aprovada. Erro ao enviar email: ${resultadoEmail.error}`
    }
    
    return NextResponse.json({
      success: true,
      message: mensagem,
      data: {
        candidaturaId,
        nome,
        email,
        status: 'APROVADO',
        emailEnviado: resultadoEmail.success,
        emailError: resultadoEmail.error,
        smtpConfigured: resultadoEmail.smtpConfigured,
      }
    })

  } catch (error) {
    console.error('Erro ao aprovar entrevista:', error)
    return NextResponse.json(
      { error: 'Erro interno ao processar aprovação' },
      { status: 500 }
    )
  }
}
