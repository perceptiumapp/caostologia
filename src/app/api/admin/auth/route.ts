import { NextResponse } from 'next/server'
import { verifyAdminCredentials } from '@/lib/services/admin-auth.service'
import { createAuditLog, AuditActions } from '@/lib/services/audit-logs.service'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, senha } = body

    if (!email || !senha) {
      return NextResponse.json(
        { success: false, error: 'Email e senha são obrigatórios' },
        { status: 400 }
      )
    }

    // Verificar credenciais no banco de dados
    const result = await verifyAdminCredentials(email, senha)

    if (!result.success) {
      // Log de tentativa de login falhada
      await createAuditLog({
        action: AuditActions.ADMIN_LOGIN,
        entityType: 'admin',
        adminEmail: email,
        description: 'Tentativa de login falhada',
        ipAddress: request.headers.get('x-forwarded-for') || undefined,
        userAgent: request.headers.get('user-agent') || undefined
      })

      return NextResponse.json(
        { success: false, error: result.error || 'Credenciais inválidas' },
        { status: 401 }
      )
    }

    // Log de login bem-sucedido
    await createAuditLog({
      adminId: result.admin?.id,
      adminEmail: result.admin?.email,
      action: AuditActions.ADMIN_LOGIN,
      entityType: 'admin',
      entityId: result.admin?.id,
      description: 'Login realizado com sucesso',
      ipAddress: request.headers.get('x-forwarded-for') || undefined,
      userAgent: request.headers.get('user-agent') || undefined
    })

    // Gerar token simples para sessão (em produção usar JWT)
    const token = Buffer.from(`${result.admin?.id}:${Date.now()}`).toString('base64')

    return NextResponse.json({
      success: true,
      admin: {
        id: result.admin?.id,
        nome: result.admin?.nome,
        email: result.admin?.email,
        role: result.admin?.role
      },
      token
    })
  } catch (error) {
    console.error('Erro no login:', error)
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
