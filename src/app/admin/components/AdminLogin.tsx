'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components'
import { FloatingOrb } from '@/components/effects'

interface AdminLoginProps {
  onLogin: () => void
}

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha: password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Credenciais inválidas')
      }

      // Salvar token de sessão
      if (data.token) {
        localStorage.setItem('admin_token', data.token)
        localStorage.setItem('admin_email', email)
        localStorage.setItem('admin_nome', data.admin?.nome || 'Administrador')
        localStorage.setItem('adminPassword', password) // Para uso em APIs
      }

      onLogin()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao fazer login')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ backgroundColor: '#050505' }}>
      {/* Background decorativo */}
      <div className="absolute inset-0 pointer-events-none">
        <FloatingOrb className="w-[500px] h-[500px] bg-[#C6A15B]/[0.04] blur-[150px] absolute top-1/4 left-1/4" delay={0} />
        <FloatingOrb className="w-[400px] h-[400px] bg-[#C6A15B]/[0.03] blur-[120px] absolute bottom-1/4 right-1/4" delay={3} />
      </div>

      <Container className="relative z-10">
        <div className="max-w-md mx-auto">
          {/* Logo e Título */}
          <div className="text-center mb-8">
            <div className="mx-auto mb-6 flex justify-center">
              <Image
                src="/images/shared/logo.png"
                alt="Caostologia"
                width={280}
                height={70}
                className="h-16 w-auto"
                priority
              />
            </div>
            <h1 className="text-2xl font-display text-[#C6A15B] mb-2">
              Painel Administrativo
            </h1>
            <p className="text-[#A7A29A]/50">
              Acesso restrito aos administradores
            </p>
          </div>

          {/* Card de Login */}
          <div className="bg-[#141416]/80 backdrop-blur-sm border border-[#C6A15B]/[0.15] ring-1 ring-inset ring-white/[0.05] rounded-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#A7A29A] mb-2">
                  E-mail
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Digite seu e-mail"
                    autoComplete="email"
                    className="w-full px-4 py-3 border border-[#C6A15B]/20 rounded-lg text-[#F3EAD8] placeholder:text-[#A7A29A]/30 focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 focus:border-[#C6A15B]/40"
                    style={{ backgroundColor: '#0B0B0D' }}
                    required
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#C6A15B]/40">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Senha */}
              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-[#A7A29A] mb-2">
                  Senha
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Digite sua senha"
                    autoComplete="current-password"
                    className="w-full px-4 py-3 border border-[#C6A15B]/20 rounded-lg text-[#F3EAD8] placeholder:text-[#A7A29A]/30 focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/30 focus:border-[#C6A15B]/40"
                    style={{ backgroundColor: '#0B0B0D' }}
                    required
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#C6A15B]/40">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-900/20 border border-red-500/30 rounded-lg text-red-400 text-sm text-center">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 border border-[#C6A15B] text-[#C6A15B] font-semibold rounded-lg hover:bg-[#C6A15B]/10 transition-all disabled:opacity-50"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Verificando...
                  </span>
                ) : (
                  'Entrar'
                )}
              </button>
            </form>

            {/* Informações de Segurança - LGPD */}
            <div className="mt-6 pt-6 border-t border-[#C6A15B]/10">
              <div className="flex items-start gap-3 text-xs text-[#A7A29A]/50">
                <svg className="w-4 h-4 text-green-500/70 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <div>
                  <p className="font-medium text-[#A7A29A]/70 mb-1">Conexão Segura</p>
                  <p>
                    Seus dados são protegidos conforme a{' '}
                    <Link href="/politica-de-privacidade" className="text-[#C6A15B]/70 hover:underline">
                      Lei Geral de Proteção de Dados (LGPD)
                    </Link>
                    . Utilizamos criptografia para proteger suas credenciais.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Rodapé */}
          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-sm text-[#A7A29A]/50 hover:text-[#C6A15B] transition-colors inline-flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Voltar para o site
            </Link>
          </div>
        </div>
      </Container>
    </div>
  )
}
