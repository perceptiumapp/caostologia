#!/usr/bin/env node

/**
 * Script de Verificação de Chaves Stripe
 * ========================================
 * 
 * Verifica se as chaves Stripe corretas estão configuradas para o ambiente.
 * 
 * Uso:
 *   node scripts/check-stripe-keys.js
 */

const fs = require('fs')
const path = require('path')

// Cores para terminal
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  bold: '\x1b[1m',
}

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`)
}

function readEnvFile() {
  const envPath = path.join(process.cwd(), '.env')
  
  if (!fs.existsSync(envPath)) {
    log('❌ Arquivo .env não encontrado!', 'red')
    process.exit(1)
  }

  const content = fs.readFileSync(envPath, 'utf-8')
  const env = {}

  content.split('\n').forEach(line => {
    const match = line.match(/^([^#=]+)=(.*)$/)
    if (match) {
      const key = match[1].trim()
      const value = match[2].trim()
      env[key] = value
    }
  })

  return env
}

function checkStripeKeys() {
  log('\n' + '='.repeat(60), 'cyan')
  log('  CAOSTOLOGIA - Verificação de Chaves Stripe', 'bold')
  log('='.repeat(60) + '\n', 'cyan')

  const env = readEnvFile()

  const publicKey = env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ''
  const secretKey = env.STRIPE_SECRET_KEY || ''
  const appUrl = env.NEXT_PUBLIC_APP_URL || ''

  // Determinar ambiente
  let ambiente = 'desconhecido'
  let deveSerTest = true

  if (appUrl.includes('localhost')) {
    ambiente = 'Desenvolvimento Local'
    deveSerTest = true
  } else if (appUrl.includes('homolog')) {
    ambiente = 'Homologação'
    deveSerTest = true
  } else if (appUrl.includes('caostologia.com.br') && !appUrl.includes('homolog')) {
    ambiente = 'Produção'
    deveSerTest = false
  }

  log(`Ambiente: ${colors.bold}${ambiente}${colors.reset}`)
  log(`URL: ${appUrl}\n`)

  // Verificar tipo de chaves
  const publicKeyType = publicKey.startsWith('pk_live_') ? 'LIVE' : publicKey.startsWith('pk_test_') ? 'TEST' : 'INVÁLIDA'
  const secretKeyType = secretKey.startsWith('sk_live_') ? 'LIVE' : secretKey.startsWith('sk_test_') ? 'TEST' : 'INVÁLIDA'

  // Status
  log('Chaves Configuradas:')
  log(`  Pública (NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY): ${publicKeyType}`, publicKeyType === 'LIVE' ? 'magenta' : 'cyan')
  log(`  Secreta (STRIPE_SECRET_KEY): ${secretKeyType}`, secretKeyType === 'LIVE' ? 'magenta' : 'cyan')
  log('')

  // Validação
  let erros = []
  let avisos = []

  // Verificar se chaves estão configuradas
  if (!publicKey || publicKey.length < 10) {
    erros.push('Chave pública não configurada')
  }
  if (!secretKey || secretKey.length < 10) {
    erros.push('Chave secreta não configurada')
  }

  // Verificar se ambas são do mesmo tipo
  if (publicKeyType !== secretKeyType) {
    erros.push(`Chaves incompatíveis! Pública é ${publicKeyType} mas Secreta é ${secretKeyType}`)
  }

  // Verificar se tipo está correto para o ambiente
  if (deveSerTest && publicKeyType === 'LIVE') {
    erros.push(`❌ ERRO CRÍTICO: Usando chaves LIVE em ambiente de ${ambiente}!`)
    erros.push('   Pagamentos serão REAIS. Troque para chaves TEST.')
  }

  if (!deveSerTest && publicKeyType === 'TEST') {
    avisos.push(`⚠️ ATENÇÃO: Usando chaves TEST em Produção!`)
    avisos.push('   Pagamentos serão simulados. Troque para chaves LIVE.')
  }

  // Exibir resultados
  if (erros.length > 0) {
    log('ERROS ENCONTRADOS:', 'red')
    erros.forEach(erro => log(`  ${erro}`, 'red'))
    log('')
    process.exit(1)
  }

  if (avisos.length > 0) {
    log('AVISOS:', 'yellow')
    avisos.forEach(aviso => log(`  ${aviso}`, 'yellow'))
    log('')
  }

  if (erros.length === 0 && avisos.length === 0) {
    log('✅ Configuração correta!', 'green')
    log(`   Ambiente: ${ambiente}`)
    log(`   Tipo de chave: ${publicKeyType}`)
    log(`   Pagamentos: ${publicKeyType === 'LIVE' ? 'REAIS 💰' : 'Simulados 🧪'}`)
    log('')
  }

  // Dicas
  if (publicKeyType === 'LIVE') {
    log('⚠️  MODO PRODUÇÃO - PAGAMENTOS REAIS', 'magenta')
    log('   - Dinheiro será cobrado e transferido', 'magenta')
    log('   - Configure webhooks em https://dashboard.stripe.com/webhooks', 'magenta')
    log('   - Ative sua conta Stripe se ainda não ativou', 'magenta')
    log('')
  } else {
    log('🧪 MODO TESTE - PAGAMENTOS SIMULADOS', 'cyan')
    log('   - Use cartão: 4242 4242 4242 4242', 'cyan')
    log('   - Nenhum dinheiro real será cobrado', 'cyan')
    log('')
  }

  log('Dashboard Stripe: https://dashboard.stripe.com', 'blue')
  log('Documentação: https://stripe.com/docs', 'blue')
  log('')
}

// Executar
try {
  checkStripeKeys()
} catch (error) {
  log(`\n❌ Erro ao verificar chaves: ${error.message}`, 'red')
  process.exit(1)
}
