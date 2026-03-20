/**
 * API Route: Enviar Certificado de Conclusao
 * POST /api/candidatura/certificado
 */

import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { gerarCertificadoPDF } from '@/lib/certificate-generator'
import { verifyAdminPassword } from '@/lib/admin-auth-helper'

export const dynamic = 'force-dynamic'

// Configuracao do transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

interface CertificateRequest {
  candidaturaId: string
  nome: string
  ultimoNome: string
  email: string
  cpf: string
  dataAprovacao: string
  cidadeIniciacao?: string
}

export async function POST(request: NextRequest) {
  try {
    // Verificar autenticacao admin
    const autorizado = await verifyAdminPassword(request.headers.get('authorization'))
    if (!autorizado) {
      return NextResponse.json(
        { success: false, error: 'Nao autorizado' },
        { status: 401 }
      )
    }

    const body: CertificateRequest = await request.json()

    if (!body.email || !body.nome || !body.candidaturaId) {
      return NextResponse.json(
        { success: false, error: 'Dados incompletos' },
        { status: 400 }
      )
    }

    // Carregar logo (tentar do servidor)
    let logoBase64: string | undefined
    try {
      const logoUrl = process.env.NEXT_PUBLIC_SITE_URL 
        ? `${process.env.NEXT_PUBLIC_SITE_URL}/images/shared/logo-white.png`
        : 'https://caostologia.com.br/images/shared/logo-white.png'
      
      const logoResponse = await fetch(logoUrl)
      if (logoResponse.ok) {
        const logoBuffer = await logoResponse.arrayBuffer()
        logoBase64 = `data:image/png;base64,${Buffer.from(logoBuffer).toString('base64')}`
      }
    } catch {
      console.log('Logo nao encontrado, usando texto')
    }

    // Gerar certificado PDF
    const certificadoPDF = await gerarCertificadoPDF({
      nome: body.nome,
      ultimoNome: body.ultimoNome,
      email: body.email,
      cpf: body.cpf,
      dataAprovacao: body.dataAprovacao,
      cidadeIniciacao: body.cidadeIniciacao,
      candidaturaId: body.candidaturaId,
    }, logoBase64)

    // Converter blob para buffer
    const pdfBuffer = Buffer.from(await certificadoPDF.arrayBuffer())

    // Enviar email
    const nomeCompleto = `${body.nome} ${body.ultimoNome}`
    
    await transporter.sendMail({
      from: `"Caostologia" <${process.env.SMTP_FROM || 'contato@caostologia.com.br'}>`,
      to: body.email,
      subject: 'Certificado de Conclusao - Principio 1 | Caostologia',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Georgia, serif; background: #F5F0E8; margin: 0; padding: 20px; }
            .container { max-width: 600px; margin: 0 auto; background: #FFFDF9; border: 1px solid #D4AF37; border-radius: 8px; overflow: hidden; }
            .header { background: linear-gradient(135deg, #1A1510 0%, #2D2520 100%); color: #D4AF37; text-align: center; padding: 30px; }
            .header h1 { margin: 0; font-size: 28px; letter-spacing: 3px; }
            .symbol { font-size: 36px; margin-bottom: 15px; }
            .content { padding: 30px; color: #4A4035; }
            .content h2 { color: #8B7209; margin-bottom: 20px; }
            .content p { line-height: 1.8; }
            .highlight { background: #F5F0E8; padding: 20px; border-left: 4px solid #D4AF37; margin: 20px 0; }
            .footer { background: #F5F0E8; padding: 20px; text-align: center; color: #6B5E4F; font-size: 12px; }
            .symbols { color: #D4AF37; font-size: 20px; letter-spacing: 20px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="symbol">☥</div>
              <h1>CAOSTOLOGIA</h1>
              <p style="margin: 10px 0 0; font-size: 12px; letter-spacing: 2px;">ORDEM INICIATICA</p>
            </div>
            
            <div class="content">
              <h2>Parabens, ${body.nome}!</h2>
              
              <p>
                E com imensa satisfacao que comunicamos a conclusao do 
                <strong>Principio 1</strong> da Caostologia.
              </p>
              
              <div class="highlight">
                <p style="margin: 0; font-style: italic;">
                  "O conhecimento e a chave que abre as portas da percepcao. 
                  Que esta conquista seja apenas o primeiro passo em sua jornada de iluminacao."
                </p>
              </div>
              
              <p>
                Seu certificado de conclusao esta anexo a este e-mail. 
                Guarde-o com carinho, pois representa sua dedicacao e 
                compromisso com os ensinamentos da Tradicao Hermetica.
              </p>
              
              <p>
                Continue sua jornada de conhecimento e autodescoberta. 
                Os proximos principios aguardam por voce.
              </p>
              
              <div class="symbols">𓂀 ☥ 𓆣</div>
              
              <p>
                Com respeito e fraternidade,<br>
                <strong>Caostologia</strong>
              </p>
            </div>
            
            <div class="footer">
              <p>Este e-mail foi enviado automaticamente.</p>
              <p>Caostologia - www.caostologia.com.br</p>
            </div>
          </div>
        </body>
        </html>
      `,
      attachments: [
        {
          filename: `Certificado_Principio1_${body.nome}_${body.ultimoNome}.pdf`,
          content: pdfBuffer,
          contentType: 'application/pdf',
        },
      ],
    })

    console.log(`Certificado enviado para: ${body.email}`)

    return NextResponse.json({
      success: true,
      message: `Certificado enviado com sucesso para ${body.email}`,
    })
  } catch (error) {
    console.error('Erro ao enviar certificado:', error)
    return NextResponse.json(
      { success: false, error: 'Erro ao enviar certificado' },
      { status: 500 }
    )
  }
}
