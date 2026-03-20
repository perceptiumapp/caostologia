/**
 * API Route: Verificar reCAPTCHA Enterprise
 * POST /api/recaptcha/verify
 */

import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const RECAPTCHA_PROJECT_ID = process.env.RECAPTCHA_PROJECT_ID || 'caostologia'
const RECAPTCHA_SECRET_KEY = process.env.RECAPTCHA_SECRET_KEY
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY

/**
 * Verifica o token do reCAPTCHA Enterprise
 * Usa o endpoint REST da API do Google Cloud
 */
export async function POST(request: NextRequest) {
  try {
    const { token, action } = await request.json()

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Token do reCAPTCHA não fornecido' },
        { status: 400 }
      )
    }

    if (!RECAPTCHA_SECRET_KEY) {
      console.warn('⚠️ RECAPTCHA_SECRET_KEY não configurada')
      // Em desenvolvimento, permitir sem validação se não houver chave
      if (process.env.NODE_ENV === 'development') {
        console.warn('⚠️ Modo desenvolvimento: reCAPTCHA não verificado')
        return NextResponse.json({ success: true, verified: true })
      }
      return NextResponse.json(
        { success: false, error: 'Configuração do reCAPTCHA Enterprise incompleta' },
        { status: 500 }
      )
    }

    // Método 1: Usar endpoint REST do reCAPTCHA Enterprise (mais simples)
    // Para Enterprise, podemos usar o endpoint v2 com a secret key
    const verifyUrl = 'https://www.google.com/recaptcha/api/siteverify'
    
    const response = await fetch(verifyUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        secret: RECAPTCHA_SECRET_KEY,
        response: token,
      }),
    })

    const data = await response.json()

    if (data.success) {
      // Score de 0.0 a 1.0 (Enterprise) ou null (v2 checkbox)
      const score = data.score
      const minScore = 0.5 // Threshold para Enterprise
      
      // Se tem score (Enterprise), verificar threshold
      if (score !== null && score !== undefined) {
        if (score >= minScore) {
          return NextResponse.json({ 
            success: true, 
            verified: true,
            score: score,
            challenge_ts: data.challenge_ts,
            hostname: data.hostname,
          })
        } else {
          console.warn(`reCAPTCHA score muito baixo: ${score} (mínimo: ${minScore})`)
          return NextResponse.json(
            { 
              success: false, 
              verified: false,
              error: 'Falha na verificação de segurança',
              score: score,
            },
            { status: 400 }
          )
        }
      } else {
        // v2 checkbox (não tem score)
        return NextResponse.json({ 
          success: true, 
          verified: true,
          challenge_ts: data.challenge_ts,
          hostname: data.hostname,
        })
      }
    } else {
      console.error('reCAPTCHA verification failed:', data['error-codes'])
      return NextResponse.json(
        { 
          success: false, 
          verified: false,
          error: 'Falha na verificação do reCAPTCHA',
          errorCodes: data['error-codes'],
        },
        { status: 400 }
      )
    }
  } catch (error) {
    console.error('Erro ao verificar reCAPTCHA Enterprise:', error)
    return NextResponse.json(
      { success: false, error: 'Erro interno ao verificar reCAPTCHA' },
      { status: 500 }
    )
  }
}
