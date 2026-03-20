import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { MATRICULA, MENSALIDADE, MensalidadeId } from '@/lib/stripe'

// Função para obter instância do Stripe (inicialização lazy)
function getStripe(): Stripe | null {
  const secretKey = process.env.STRIPE_SECRET_KEY
  if (!secretKey) {
    console.warn('STRIPE_SECRET_KEY não configurada')
    return null
  }
  return new Stripe(secretKey, {
    apiVersion: '2024-12-18.acacia' as Stripe.LatestApiVersion,
  })
}

export async function POST(request: NextRequest) {
  const stripe = getStripe()
  if (!stripe) {
    return NextResponse.json(
      { error: 'Serviço de pagamento não configurado' },
      { status: 503 }
    )
  }
  try {
    const body = await request.json()
    const { tipo, planoId, email, nome } = body as {
      tipo: 'matricula' | 'mensalidade'
      planoId: string
      email?: string
      nome?: string
    }

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
    
    let productName: string
    let productDescription: string
    let preco: number

    // Determinar o produto baseado no tipo
    if (tipo === 'matricula') {
      productName = `Caostologia - ${MATRICULA.nome}`
      productDescription = MATRICULA.descricao
      preco = MATRICULA.preco
    } else if (tipo === 'mensalidade' && planoId && MENSALIDADE[planoId as MensalidadeId]) {
      const plano = MENSALIDADE[planoId as MensalidadeId]
      productName = `Caostologia - Mensalidade ${plano.nome}`
      productDescription = plano.descricao
      preco = plano.preco
    } else {
      return NextResponse.json(
        { error: 'Tipo de pagamento ou plano inválido' },
        { status: 400 }
      )
    }

    // Criar sessão de checkout
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer_email: email,
      metadata: {
        tipo,
        planoId: planoId || 'matricula',
        nome: nome || '',
      },
      line_items: [
        {
          price_data: {
            currency: 'brl',
            product_data: {
              name: productName,
              description: productDescription,
              images: [`${baseUrl}/images/shared/logo.png`],
            },
            unit_amount: Math.round(preco * 100), // Stripe usa centavos
          },
          quantity: 1,
        },
      ],
      success_url: `${baseUrl}/pagamento/sucesso?session_id={CHECKOUT_SESSION_ID}&tipo=${tipo}`,
      cancel_url: `${baseUrl}/pagamento${tipo === 'matricula' ? '/matricula' : ''}?cancelado=true`,
      locale: 'pt-BR',
      billing_address_collection: 'required',
      custom_fields: [
        {
          key: 'cpf',
          label: { type: 'custom', custom: 'CPF' },
          type: 'text',
        },
      ],
    })

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
    })
  } catch (error) {
    console.error('Erro ao criar sessão de checkout:', error)
    
    if (error instanceof Stripe.errors.StripeError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode || 500 }
      )
    }

    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

// Endpoint para verificar status de uma sessão
export async function GET(request: NextRequest) {
  const stripe = getStripe()
  if (!stripe) {
    return NextResponse.json(
      { error: 'Serviço de pagamento não configurado' },
      { status: 503 }
    )
  }

  try {
    const { searchParams } = new URL(request.url)
    const sessionId = searchParams.get('session_id')

    if (!sessionId) {
      return NextResponse.json(
        { error: 'session_id é obrigatório' },
        { status: 400 }
      )
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ['customer', 'payment_intent'],
    })

    return NextResponse.json({
      status: session.status,
      paymentStatus: session.payment_status,
      customerEmail: session.customer_email,
      amountTotal: session.amount_total ? session.amount_total / 100 : 0,
      metadata: session.metadata,
    })
  } catch (error) {
    console.error('Erro ao verificar sessão:', error)
    return NextResponse.json(
      { error: 'Erro ao verificar sessão' },
      { status: 500 }
    )
  }
}
